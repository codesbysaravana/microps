import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import v1Routes from './routes/v1';
import webhookRoutes from './routes/v1/webhook.routes';
import { httpMetrics, metricsHandler } from './utils/metrics';

const app: Express = express();

// Trust Cloudflare and AWS ALB proxy headers (X-Forwarded-Proto, CF-Connecting-IP)
app.set('trust proxy', 1);

// Prometheus metrics (internal only, scraped over the docker network)
app.get('/metrics', metricsHandler);
app.use(httpMetrics);

// Security and utility middlewares
app.use(helmet());
app.use(cors({
  origin: [
    'https://microps.in',
    'http://localhost:5173',
  ],
  credentials: true,
}));

// Rate limiting (application-level, backup to nginx rate limiting)
// General API rate limit: 100 requests per 15 minutes per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false, // Disable `X-RateLimit-*` headers
  // Skip rate limiting for health check endpoint
  skip: (req) => req.path === '/health' || req.originalUrl.split('?')[0] === '/api/v1/health',
});

// Stricter rate limit for auth endpoints: 10 requests per 15 minutes per IP
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many authentication attempts, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Mount Stripe webhook route BEFORE express.json() so raw body buffer is preserved for HMAC verification
app.use('/api/v1/webhooks', express.raw({ type: 'application/json' }), webhookRoutes);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Apply rate limiting to all API routes
app.use('/api/v1', apiLimiter);

// Apply stricter rate limiting to auth routes
app.use('/api/v1/auth/login', authLimiter);
app.use('/api/v1/auth/signup', authLimiter);

// API Routes
app.use('/api/v1', v1Routes);

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

export default app;




/*notes for app.set('trust proxy', 1):

The Problem: Because Express sits behind a load balancer (like Cloudflare/AWS), it mistakenly sees the load balancer's IP as the user's IP, which breaks rate limiters and logging.
The Solution: Load balancers inject an X-Forwarded-For header containing the actual user's IP, but Express ignores it by default for security reasons.
The Code: app.set('trust proxy', 1) tells Express to safely trust the first proxy in front of it and use the injected IP header to identify the real user. */

