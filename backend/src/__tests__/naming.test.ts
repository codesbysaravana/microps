import {
  generateTargetGroupName,
  generateServiceName,
  generateTaskFamilyName,
  generateEcrImageTag,
  generateEcrImageUri
} from '../utils/naming';

describe('naming utilities', () => {
  describe('generateTargetGroupName', () => {
    it('should generate deterministic names for same inputs', () => {
      const name1 = generateTargetGroupName(123, 'my-app');
      const name2 = generateTargetGroupName(123, 'my-app');
      expect(name1).toBe(name2);
    });

    it('should generate different names for different project names', () => {
      const name1 = generateTargetGroupName(123, 'my-app');
      const name2 = generateTargetGroupName(123, 'my-other-app');
      expect(name1).not.toBe(name2);
    });

    it('should generate different names for different user IDs', () => {
      const name1 = generateTargetGroupName(123, 'my-app');
      const name2 = generateTargetGroupName(456, 'my-app');
      expect(name1).not.toBe(name2);
    });

    it('should handle long project names without exceeding 32 char limit', () => {
      const longName = 'this-is-a-very-long-project-name-that-would-normally-cause-collisions';
      const name = generateTargetGroupName(123, longName);
      expect(name.length).toBeLessThanOrEqual(32);
    });

    it('should generate valid AWS target group names (alphanumeric + hyphens)', () => {
      const name = generateTargetGroupName(123, 'my-app');
      expect(name).toMatch(/^[a-zA-Z0-9-]+$/);
    });

    it('should include userId in the name for debuggability', () => {
      const name = generateTargetGroupName(123, 'my-app');
      expect(name).toContain('123');
    });

    it('should handle special characters in project names', () => {
      const name = generateTargetGroupName(123, 'my_app@2024!');
      expect(name).toMatch(/^[a-zA-Z0-9-]+$/);
      expect(name.length).toBeLessThanOrEqual(32);
    });

    it('should prevent collision for similar prefixes', () => {
      // This was the original bug: substring(0,14) would cause collisions
      const name1 = generateTargetGroupName(123, 'my-app-version-1-production');
      const name2 = generateTargetGroupName(123, 'my-app-version-2-production');
      expect(name1).not.toBe(name2);
    });
  });

  describe('generateServiceName', () => {
    it('should generate deterministic service names', () => {
      const name1 = generateServiceName(123, 'my-app');
      const name2 = generateServiceName(123, 'my-app');
      expect(name1).toBe(name2);
    });

    it('should use svc- prefix', () => {
      const name = generateServiceName(123, 'my-app');
      expect(name).toMatch(/^svc-u/);
    });
  });

  describe('generateTaskFamilyName', () => {
    it('should generate deterministic task family names', () => {
      const name1 = generateTaskFamilyName(123, 'my-app');
      const name2 = generateTaskFamilyName(123, 'my-app');
      expect(name1).toBe(name2);
    });

    it('should use task- prefix', () => {
      const name = generateTaskFamilyName(123, 'my-app');
      expect(name).toMatch(/^task-u/);
    });
  });

  describe('generateEcrImageTag', () => {
    it('should generate namespaced tags with userId and projectId', () => {
      const tag = generateEcrImageTag(123, 456, 'build-123456789');
      expect(tag).toBe('u123-p456-build-123456789');
    });

    it('should handle retry build IDs', () => {
      const tag = generateEcrImageTag(123, 456, 'retry-2-987654321');
      expect(tag).toBe('u123-p456-retry-2-987654321');
    });

    it('should reject invalid buildId characters', () => {
      expect(() => generateEcrImageTag(123, 456, 'build@123!')).toThrow('Invalid buildId format');
    });

    it('should allow underscores and hyphens in buildId', () => {
      const tag = generateEcrImageTag(123, 456, 'build_retry-123');
      expect(tag).toBe('u123-p456-build_retry-123');
    });

    it('should create unique tags per user', () => {
      const tag1 = generateEcrImageTag(123, 456, 'build-123');
      const tag2 = generateEcrImageTag(999, 456, 'build-123');
      expect(tag1).not.toBe(tag2);
      expect(tag1).toContain('u123');
      expect(tag2).toContain('u999');
    });

    it('should create unique tags per project', () => {
      const tag1 = generateEcrImageTag(123, 456, 'build-123');
      const tag2 = generateEcrImageTag(123, 789, 'build-123');
      expect(tag1).not.toBe(tag2);
      expect(tag1).toContain('p456');
      expect(tag2).toContain('p789');
    });
  });

  describe('generateEcrImageUri', () => {
    const REGISTRY = '688567265418.dkr.ecr.ap-southeast-2.amazonaws.com';

    it('should generate full ECR URI with registry and tag', () => {
      const uri = generateEcrImageUri(REGISTRY, 123, 456, 'build-123456789');
      expect(uri).toBe(`${REGISTRY}/microps-hq:u123-p456-build-123456789`);
    });

    it('should use microps-hq as the repository name', () => {
      const uri = generateEcrImageUri(REGISTRY, 123, 456, 'build-123');
      expect(uri).toContain('/microps-hq:');
    });

    it('should handle different registries', () => {
      const customRegistry = '123456789012.dkr.ecr.us-east-1.amazonaws.com';
      const uri = generateEcrImageUri(customRegistry, 123, 456, 'build-123');
      expect(uri).toContain(customRegistry);
    });
  });
});
