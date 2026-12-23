import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express, { NextFunction, Request, Response } from 'express';
import {
  AdminSessionStore,
  extractBearerToken,
  getConfiguredAdminCredentials,
  LoginRateLimiter,
  verifyAdminCredentials,
} from './server/auth';
import { generatePortfolioPptxBuffer } from './server/pptxExporter';
import { INITIAL_PROJECTS } from './src/data/projects';
import { mergeSavedProjects } from './src/utils/portfolio';

const app = express();
const workspaceRoot = process.cwd();
const isProd = process.env.NODE_ENV === 'production';
const parsedPort = Number(process.env.PORT);
const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 3000;

const sessionStore = new AdminSessionStore();
const rateLimiter = new LoginRateLimiter();

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (err && typeof err === 'object' && 'status' in err && (err as { status?: number }).status === 400) {
    if (req.path.startsWith('/api/')) {
      res.status(400).json({ error: 'Некорректный JSON-запрос.' });
      return;
    }
  }
  next(err);
});

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  const session = sessionStore.verify(token);
  if (!session) {
    res.status(401).json({ error: 'Требуется вход администратора.' });
    return;
  }
  (req as Request & { adminEmail?: string }).adminEmail = session.email;
  next();
}

app.get('/healthz', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.status(200).send('ok\n');
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const configured = getConfiguredAdminCredentials();
  if (!configured) {
    res.status(503).json({
      error: 'Учётные данные администратора не настроены (ADMIN_EMAIL / ADMIN_PASSWORD в .env).',
    });
    return;
  }

  const clientKey = req.ip || req.socket.remoteAddress || 'unknown';
  if (rateLimiter.isBlocked(clientKey)) {
    res.status(429).json({
      error: 'Слишком много неудачных попыток входа. Повторите позже.',
    });
    return;
  }

  const email = typeof req.body?.email === 'string' ? req.body.email : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!email.trim() || !password) {
    res.status(400).json({ error: 'Введите логин и пароль.' });
    return;
  }

  if (!verifyAdminCredentials(email, password, configured)) {
    rateLimiter.recordFailure(clientKey);
    res.status(401).json({ error: 'Неверный логин или пароль.' });
    return;
  }

  rateLimiter.reset(clientKey);
  const { token, session } = sessionStore.create(configured.email);
  res.status(200).json({
    token,
    email: session.email,
    expiresAt: session.expiresAt,
  });
});

app.get('/api/auth/me', requireAdmin, (req: Request, res: Response) => {
  const adminEmail = (req as Request & { adminEmail?: string }).adminEmail ?? '';
  res.status(200).json({ authenticated: true, email: adminEmail });
});

app.post('/api/auth/logout', (req: Request, res: Response) => {
  const token = extractBearerToken(req.headers.authorization);
  sessionStore.revoke(token);
  res.status(200).json({ ok: true });
});

app.post('/api/export/pptx', requireAdmin, async (req: Request, res: Response) => {
  try {
    let projects = INITIAL_PROJECTS;
    if (req.body && Array.isArray(req.body.projects)) {
      const merged = mergeSavedProjects(INITIAL_PROJECTS, JSON.stringify({ projects: req.body.projects }));
      if (!merged.error) {
        projects = merged.projects;
      }
    }

    const pptxBuffer = await generatePortfolioPptxBuffer(projects, workspaceRoot);
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    );
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="medtech-portfolio-presentation.pptx"',
    );
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send(pptxBuffer);
  } catch (err) {
    console.error('PPTX export error:', err instanceof Error ? err.message : 'unknown');
    res.status(500).json({ error: 'Не удалось сформировать PPTX-презентацию.' });
  }
});

app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'Маршрут API не найден.' });
});

app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error('API error:', err instanceof Error ? err.message : 'unknown');
  res.status(500).json({ error: 'Внутренняя ошибка сервера.' });
});

// Safe static /img serving (blocks .DS_Store, ._* and path traversal)
function mountImgStatic(): void {
  const primaryImgRoot = path.resolve(workspaceRoot, 'img');
  const distImgRoot = path.resolve(workspaceRoot, 'dist', 'img');
  const imgRoot = fs.existsSync(primaryImgRoot) ? primaryImgRoot : distImgRoot;
  const mimeTypes: Record<string, string> = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
  };

  app.use('/img', (req: Request, res: Response, next: NextFunction) => {
    let decoded = '';
    try {
      decoded = decodeURIComponent((req.path ?? '').split('?')[0]);
    } catch {
      res.status(400).end();
      return;
    }
    const resolved = path.resolve(imgRoot, `.${decoded}`);
    const base = path.basename(resolved);
    if (
      !resolved.startsWith(`${imgRoot}${path.sep}`) ||
      base === '.DS_Store' ||
      base.startsWith('._')
    ) {
      next();
      return;
    }
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
      next();
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    res.setHeader('Content-Type', mimeTypes[ext] ?? 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=604800');
    fs.createReadStream(resolved).pipe(res);
  });
}

async function startServer(): Promise<void> {
  if (!isProd) {
    mountImgStatic();
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(workspaceRoot, 'dist');
    app.use('/assets', express.static(path.join(distDir, 'assets'), { maxAge: '30d', immutable: true }));
    mountImgStatic();
    app.use(express.static(distDir, { index: false, maxAge: '1h' }));
    app.get('*', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Маршрут не найден.' });
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) {
        next();
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(indexFile);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
