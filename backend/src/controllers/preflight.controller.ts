import { Request, Response } from 'express';
import { runPreflightAnalysis } from '../services/preflight/engine.service';
import { AnalyzeRepoInput } from '../validators/preflight.validator';
import { redisClient } from '../config/redis';
import crypto from 'crypto';

export const analyzeRepository = async (req: Request, res: Response): Promise<void> => {
  try {
    const { repoUrl } = req.body as AnalyzeRepoInput;

    const cacheKey = `preflight:repo:${crypto.createHash('md5').update(repoUrl).digest('hex')}`;
    const cachedResult = await redisClient.get(cacheKey);

    if (cachedResult) {
      const parsedReport = JSON.parse(cachedResult);
      res.status(parsedReport.success ? 200 : 400).json({
        success: parsedReport.success,
        data: parsedReport,
      });
      return;
    }

    // We run the heavy preflight analysis synchronously for now, as it takes ~1.8s.
    // In a massive scale app, this might be offloaded to a queue, but the user explicitly wants a fast 10-second demo block.
    const report = await runPreflightAnalysis(repoUrl);

    // Cache the result for 1 hour (3600 seconds)
    await redisClient.setex(cacheKey, 3600, JSON.stringify(report));

    res.status(report.success ? 200 : 400).json({
      success: report.success,
      data: report,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: 'Failed to run Pre-Flight Analysis',
      error: err.message,
    });
  }
};
