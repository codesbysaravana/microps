import crypto from 'crypto';

/**
 * Generates a collision-resistant, deterministic target group name.
 * AWS limit: 32 chars, alphanumeric + hyphens only.
 *
 * Format: tg-u{userId}-{hash}
 * Where hash is first 8 chars of SHA-256 hex digest of projectName.
 *
 * Examples:
 *   generateTargetGroupName(123, "my-app") -> "tg-u123-a1b2c3d4"
 *   generateTargetGroupName(123, "my-app-with-very-long-name") -> "tg-u123-e5f6g7h8" (different hash)
 *
 * @param userId - Numeric user ID
 * @param projectName - Full project name (no length restriction)
 * @returns Target group name, max 32 chars
 */
export function generateTargetGroupName(userId: number, projectName: string): string {
  // Hash the full project name to 8 hex chars (4 billion combinations)
  const hash = crypto.createHash('sha256').update(projectName).digest('hex').substring(0, 8);

  // Format: tg-u{userId}-{hash}
  // Max length: "tg-u" (4) + userId (assume max 10 digits) + "-" (1) + hash (8) = 23 chars (well under 32)
  const targetGroupName = `tg-u${userId}-${hash}`;

  // Validate AWS naming constraints
  if (targetGroupName.length > 32) {
    throw new Error(`Target group name exceeds 32 chars: ${targetGroupName}`);
  }

  if (!/^[a-zA-Z0-9-]+$/.test(targetGroupName)) {
    throw new Error(`Target group name contains invalid characters: ${targetGroupName}`);
  }

  return targetGroupName;
}

/**
 * Generates a collision-resistant, deterministic ECS service name.
 *
 * Format: svc-u{userId}-{hash}
 *
 * @param userId - Numeric user ID
 * @param projectName - Full project name
 * @returns Service name for ECS
 */
export function generateServiceName(userId: number, projectName: string): string {
  const hash = crypto.createHash('sha256').update(projectName).digest('hex').substring(0, 8);
  return `svc-u${userId}-${hash}`;
}

/**
 * Generates a collision-resistant, deterministic ECS task family name.
 *
 * Format: task-u{userId}-{hash}
 *
 * @param userId - Numeric user ID
 * @param projectName - Full project name
 * @returns Task family name for ECS
 */
export function generateTaskFamilyName(userId: number, projectName: string): string {
  const hash = crypto.createHash('sha256').update(projectName).digest('hex').substring(0, 8);
  return `task-u${userId}-${hash}`;
}

/**
 * Generates a namespaced ECR image tag with lifecycle-friendly structure.
 *
 * Format: u{userId}/p{projectId}:{buildId}
 *
 * This format enables:
 * - Per-tenant namespace isolation (u{userId}/)
 * - Per-project grouping (p{projectId})
 * - Lifecycle policies targeting specific tenant/project prefixes
 * - IAM resource-level policies scoped by tag prefix
 *
 * Examples:
 *   generateEcrImageTag(123, 456, "build-123456789") -> "u123/p456:build-123456789"
 *   generateEcrImageTag(123, 456, "retry-2-987654321") -> "u123/p456:retry-2-987654321"
 *
 * @param userId - Numeric user ID
 * @param projectId - Numeric project ID
 * @param buildId - Unique build identifier (e.g., "build-{timestamp}" or "retry-{n}-{timestamp}")
 * @returns ECR image tag in format u{userId}/p{projectId}:{buildId}
 */
export function generateEcrImageTag(userId: number, projectId: number, buildId: string): string {
  // Validate buildId format (alphanumeric, hyphens, underscores only)
  if (!/^[a-zA-Z0-9_-]+$/.test(buildId)) {
    throw new Error(`Invalid buildId format: ${buildId}. Must be alphanumeric with hyphens/underscores only.`);
  }

  return `u${userId}/p${projectId}:${buildId}`;
}

/**
 * Generates the full ECR image URI for a build.
 *
 * Format: {registry}/microps-hq:u{userId}/p{projectId}:{buildId}
 *
 * @param ecrRegistry - ECR registry URL (e.g., "688567265418.dkr.ecr.ap-southeast-2.amazonaws.com")
 * @param userId - Numeric user ID
 * @param projectId - Numeric project ID
 * @param buildId - Unique build identifier
 * @returns Full ECR image URI
 */
export function generateEcrImageUri(ecrRegistry: string, userId: number, projectId: number, buildId: string): string {
  const tag = generateEcrImageTag(userId, projectId, buildId);
  return `${ecrRegistry}/microps-hq:${tag}`;
}
