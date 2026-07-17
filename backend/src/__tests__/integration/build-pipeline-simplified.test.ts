/**
 * Simplified Build Pipeline Integration Tests
 * Tests core logic without full app initialization to avoid ESM import issues
 */

describe('Build Pipeline - Core Logic Tests', () => {
  describe('Diagnostic Engine', () => {
    it('should detect npm peer dependency conflicts', async () => {
      const { analyzeBuildFailure } = await import('../../services/diagnostics/diagnostic.engine');

      const buildLogs = `
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
npm ERR! Found: react@18.0.0
npm ERR! Could not resolve dependency:
npm ERR! peer react@"^17.0.0" from react-router-dom@5.3.0
      `;

      const diagnostic = await analyzeBuildFailure(buildLogs, 'test-job-123');

      expect(diagnostic.ruleId).toBe('NPM_PEER_DEPS_CONFLICT');
      expect(diagnostic.probability).toMatch(/\d+%/); // Any percentage
      expect(diagnostic.fixAction).toBeDefined();
      expect(diagnostic.fixAction?.payload.installCommand).toContain('--legacy-peer-deps');
    });

    it('should detect TypeScript compilation errors', async () => {
      const { analyzeBuildFailure } = await import('../../services/diagnostics/diagnostic.engine');

      const buildLogs = `
error TS2322: Type 'string' is not assignable to type 'number'.
src/app.ts(45,7): error TS2304: Cannot find name 'process'.
Found 2 errors in 1 file.
      `;

      const diagnostic = await analyzeBuildFailure(buildLogs, 'test-job-456');

      expect(diagnostic.ruleId).toBe('TS_COMPILATION_ERRORS');
      expect(diagnostic.failureTitle).toContain('TypeScript');
    });

    it('should detect missing build script', async () => {
      const { analyzeBuildFailure } = await import('../../services/diagnostics/diagnostic.engine');

      const buildLogs = `
npm ERR! Missing script: "build"
npm ERR!
npm ERR! To see a list of scripts, run:
npm ERR!   npm run
      `;

      const diagnostic = await analyzeBuildFailure(buildLogs, 'test-job-789');

      expect(diagnostic.ruleId).toBe('MISSING_BUILD_SCRIPT');
      expect(diagnostic.fixAction?.actionType).toBe('SET_BUILD_CMD');
    });

    it('should detect port binding conflicts', async () => {
      const { analyzeBuildFailure } = await import('../../services/diagnostics/diagnostic.engine');

      const buildLogs = `
Error: listen EADDRINUSE: address already in use :::8080
    at Server.setupListenHandle [as _listen2] (net.js:1318:16)
      `;

      const diagnostic = await analyzeBuildFailure(buildLogs, 'test-job-999');

      expect(diagnostic.ruleId).toBe('PORT_BIND_CONFLICT');
      expect(diagnostic.fixAction?.actionType).toBe('SET_ENV_PORT');
      expect(diagnostic.fixAction?.payload.env).toBeDefined();
    });

    it('should detect Vite build failures', async () => {
      const { analyzeBuildFailure } = await import('../../services/diagnostics/diagnostic.engine');

      const buildLogs = `
[vite] ERROR: Failed to resolve import "@/components/ui"
ERROR: Could not resolve "react/jsx-runtime"
      `;

      const diagnostic = await analyzeBuildFailure(buildLogs, 'test-job-vite');

      expect(diagnostic.ruleId).toBe('VITE_BUILD_FAIL');
      expect(diagnostic.failureTitle).toContain('Vite');
    });

    it('should detect Python module errors', async () => {
      const { analyzeBuildFailure } = await import('../../services/diagnostics/diagnostic.engine');

      const buildLogs = `
ModuleNotFoundError: No module named 'fastapi'
Traceback (most recent call last):
  File "main.py", line 1, in <module>
    from fastapi import FastAPI
      `;

      const diagnostic = await analyzeBuildFailure(buildLogs, 'test-job-python');

      expect(diagnostic.ruleId).toBe('PYTHON_MODULE_NOT_FOUND');
      expect(diagnostic.failureTitle).toContain('Python module');
    });
  });

  describe('ECR Image Tagging', () => {
    it('should generate namespaced ECR image tags', async () => {
      const { generateEcrImageTag, generateEcrImageUri } = await import('../../utils/naming');

      const tag = generateEcrImageTag(123, 456, 'build-123456789');
      expect(tag).toBe('u123/p456:build-123456789');

      const uri = generateEcrImageUri(
        '688567265418.dkr.ecr.ap-southeast-2.amazonaws.com',
        123,
        456,
        'build-123456789'
      );
      expect(uri).toBe('688567265418.dkr.ecr.ap-southeast-2.amazonaws.com/microps-hq:u123/p456:build-123456789');
    });

    it('should reject invalid buildId formats', async () => {
      const { generateEcrImageTag } = await import('../../utils/naming');

      expect(() => generateEcrImageTag(123, 456, 'build@123!')).toThrow('Invalid buildId format');
      expect(() => generateEcrImageTag(123, 456, 'build 123')).toThrow('Invalid buildId format');
    });

    it('should support retry build IDs', async () => {
      const { generateEcrImageTag } = await import('../../utils/naming');

      const tag = generateEcrImageTag(123, 456, 'retry-2-987654321');
      expect(tag).toBe('u123/p456:retry-2-987654321');
    });
  });

  describe('Target Group Naming', () => {
    it('should generate collision-resistant target group names', async () => {
      const { generateTargetGroupName } = await import('../../utils/naming');

      const name1 = generateTargetGroupName(123, 'my-app');
      const name2 = generateTargetGroupName(123, 'my-app');
      const name3 = generateTargetGroupName(123, 'my-other-app');

      // Deterministic
      expect(name1).toBe(name2);

      // Collision-resistant
      expect(name1).not.toBe(name3);

      // AWS compliant
      expect(name1.length).toBeLessThanOrEqual(32);
      expect(name1).toMatch(/^[a-zA-Z0-9-]+$/);
    });

    it('should handle long project names without exceeding 32 chars', async () => {
      const { generateTargetGroupName } = await import('../../utils/naming');

      const longName = 'this-is-a-very-long-project-name-that-would-normally-cause-collisions-with-substring-approach';
      const tgName = generateTargetGroupName(123, longName);

      expect(tgName.length).toBeLessThanOrEqual(32);
    });

    it('should generate unique names for similar prefixes', async () => {
      const { generateTargetGroupName } = await import('../../utils/naming');

      const name1 = generateTargetGroupName(123, 'my-app-version-1-production');
      const name2 = generateTargetGroupName(123, 'my-app-version-2-production');

      expect(name1).not.toBe(name2);
    });
  });

  describe('Service and Task Family Naming', () => {
    it('should generate deterministic service names', async () => {
      const { generateServiceName } = await import('../../utils/naming');

      const name1 = generateServiceName(123, 'my-app');
      const name2 = generateServiceName(123, 'my-app');

      expect(name1).toBe(name2);
      expect(name1).toMatch(/^svc-u123-/);
    });

    it('should generate deterministic task family names', async () => {
      const { generateTaskFamilyName } = await import('../../utils/naming');

      const name1 = generateTaskFamilyName(123, 'my-app');
      const name2 = generateTaskFamilyName(123, 'my-app');

      expect(name1).toBe(name2);
      expect(name1).toMatch(/^task-u123-/);
    });
  });

  describe('Project Name Sanitization', () => {
    it('should sanitize project names for AWS compatibility', async () => {
      const { sanitizeProjectName } = await import('../../services/build/builder.service');

      expect(sanitizeProjectName('My App!')).toBe('my-app');
      expect(sanitizeProjectName('test_project@2024')).toBe('test-project-2024');
      expect(sanitizeProjectName('  spaces  ')).toBe('spaces');
      expect(sanitizeProjectName('multiple---dashes')).toBe('multiple-dashes');
    });

    it('should fallback to repo URL when name is empty', async () => {
      const { sanitizeProjectName } = await import('../../services/build/builder.service');

      const result = sanitizeProjectName('', 'https://github.com/user/my-repo.git');
      expect(result).toBe('my-repo');
    });

    it('should default to "app" when both name and URL are empty', async () => {
      const { sanitizeProjectName } = await import('../../services/build/builder.service');

      const result = sanitizeProjectName('', '');
      expect(result).toBe('app');
    });
  });
});
