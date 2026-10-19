/**
 * Input validation for the tenant build pipeline.
 *
 * repoUrl, branch, runtime, buildCommand and installCommand are interpolated
 * into the bash script that runs on the self-hosted build runner
 * (see generateTenantScript in services/build/builder.service.ts).
 * Without validation, any signed-up user could smuggle shell metacharacters
 * or newlines into those fields and execute arbitrary commands on the runner,
 * which holds AWS credentials.
 *
 * Strategy:
 *  - repoUrl / branch / runtime: strict whitelists (they never legitimately
 *    need shell metacharacters, whitespace or quotes).
 *  - buildCommand / installCommand: these run BY DESIGN inside the tenant's
 *    own container (Dockerfile RUN), so && / flags / paths stay allowed.
 *    They are only blocked from escaping the Dockerfile into the runner's
 *    bash script: no newlines and no reserved heredoc delimiter.
 */

// Plain http(s) git URL: host, optional port, path segments. No whitespace,
// quotes, or shell metacharacters (; & | $ ` < > ( )).
const SAFE_REPO_URL = /^https?:\/\/[A-Za-z0-9][A-Za-z0-9.-]*(:\d+)?(\/[A-Za-z0-9._~+-]*)*\/?$/;

// Git branch/ref: starts alphanumeric, then letters/digits/. _ / -, no "..".
// A leading "-" (option injection into git clone) is impossible by construction.
const SAFE_BRANCH = /^(?!.*\.\.)[A-Za-z0-9][A-Za-z0-9._/-]{0,127}$/;

// Docker image reference as used for the base image: name or name:tag.
// Covers both registry-style values ("node:20-alpine") and the radar's
// language labels ("Node.js", "Python", "Go", "Java", "javascript").
const SAFE_RUNTIME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,49}(:[A-Za-z0-9][A-Za-z0-9._-]{0,49})?$/;

// Reserved heredoc delimiter used inside the generated script.
const HEREDOC_DELIMITER = 'DOCKEREOF';

export function validateBuildInputs(
  repoUrl: string,
  branch: string,
  buildCommand?: string,
  installCommand?: string,
  runtime?: string
): void {
  if (!SAFE_REPO_URL.test(repoUrl)) {
    throw new Error(
      'Invalid repository URL: expected a plain http(s) git URL ' +
      '(e.g. https://github.com/user/repo). Shell characters, whitespace and quotes are not allowed.'
    );
  }

  if (!SAFE_BRANCH.test(branch)) {
    throw new Error(
      'Invalid branch name: only letters, digits and . _ / - are allowed, ' +
      'it must start with a letter or digit, and ".." is not allowed.'
    );
  }

  const singleLine = (label: string, cmd?: string) => {
    if (cmd && (/[\r\n]/.test(cmd) || cmd.includes(HEREDOC_DELIMITER))) {
      throw new Error(
        `Invalid ${label}: must be a single line and must not contain the reserved delimiter ${HEREDOC_DELIMITER}.`
      );
    }
  };
  singleLine('buildCommand', buildCommand);
  singleLine('installCommand', installCommand);

  if (runtime && !SAFE_RUNTIME.test(runtime)) {
    throw new Error(
      'Invalid runtime: expected a docker image reference like node:20-alpine. ' +
      'Shell characters and whitespace are not allowed.'
    );
  }
}
