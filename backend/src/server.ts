import dotenv from 'dotenv';
import path from 'path';
import os from 'os';

// Load environment variables BEFORE importing any application code
const isDev = process.env.NODE_ENV === 'development' || process.argv.some(arg => arg.includes('ts-node') || arg.includes('nodemon'));
const envFile = isDev ? '.env.development' : '.env.production';
dotenv.config({ path: path.resolve(process.cwd(), envFile) });
dotenv.config(); // fallback to default .env

import app from './app';

import { runEnterpriseMigrationAndSeed } from './scripts/init_enterprise_schema';
import { startIdleScaler } from './jobs/idle-scaler.job';

const PORT = process.env.PORT || 8000;

//start with migrations with current arch (i know problems with startup, but if any changes this is enterprise sop)
runEnterpriseMigrationAndSeed()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`[Backend API] Server is running on http://localhost:${PORT}`);
      console.log(process.platform);
      console.log(os.type());

      // Start the idle-scale-to-zero job (runs every 5 minutes)
      startIdleScaler();
    });
  })
  .catch((err) => {
    console.error('[Backend API] Failed to initialize database schema on startup:', err);
    process.exit(1);
  });
