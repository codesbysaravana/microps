# <img src="frontend/public/logo.png" width="36" alt="MicrOps Logo" align="top" /> MicrOps — Autonomous No-Code Cloud DevOps & Serverless Container Orchestrator

[![Production Status: Verified](https://img.shields.io/badge/Production%20Status-Verified%20Live-brightgreen?style=for-the-badge)](http://13.238.226.195)
[![AWS Region: ap-southeast-2](https://img.shields.io/badge/AWS%20Region-Sydney%20%28ap--southeast--2%29-ff9900?style=for-the-badge&logo=amazon-aws)](https://aws.amazon.com/)
[![Runtime: Node.js 20 LTS](https://img.shields.io/badge/Runtime-Node.js%2020%20LTS-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![Frontend: React 18 + Vite](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react)](https://vitejs.dev/)

**MicrOps** (`microps.in`) is an enterprise-grade, autonomous No-Code DevOps platform engineered to eliminate manual cloud engineering overhead. By simply pasting any Git repository URL, MicrOps performs deep AI-driven pre-flight repository inspection, constructs resilient OCI container images via isolated worker queues, streams real-time build telemetry, and deploys zero-downtime microservices directly onto AWS ECS Fargate serverless clusters.

---

## 🌐 Live Production Deployment

MicrOps is live on AWS in the **Sydney (`ap-southeast-2`)** region running under a highly cost-optimized, secure hybrid cloud architecture:
- **Live Production Domain**: [http://microps.in](http://microps.in) (Direct A-Record resolution)
- **Elastic IP Host**: [http://13.238.226.195](http://13.238.226.195)
- **API Gateway Endpoint**: `http://13.238.226.195/api/v1/`
- **Dual Reverse Proxy Engine**: Nginx reverse proxy serving static React SPA artifacts from `/var/www/microps-frontend` and proxying `/api/` requests directly to underlying Node.js PM2 daemons on port `8000`. Synchronized continuously with Amazon S3 (`microps-client`) via automated GitHub Actions CI/CD (`deploy-frontend.yml`).

---

## ✨ Key Platform Features

### 🎨 1. Obsidian & Gold Enterprise Design System
- **Curated Visual Palette**: Engineered around strict Obsidian Deep (`#050505`), Gold (`#C9982D`), and Ivory (`#F6F4EF`) design tokens with consistent 8-point spatial hierarchy.
- **Decomposed 9-Stage Deployment Control Center**: Modular architecture separating deployment configuration from live operational telemetry (`DeployHeader`, `RepoInput`, `ConfigPanel`, `PreflightResults`, `PipelineView`, `LogConsole`, `DiagnosticBanner`, `InfraTimeline`, `HealthSummary`).
- **Streamlined Operator Navigation**: 5-tab clean workspace navigation (Overview, Projects, Deployments, Billing, Settings) with real-time incident alert banners.

### 📡 2. Automated Pre-Flight Intelligence & Cost Oracle
- **Radar Scanning**: Automatically clones and audits target GitHub repositories to detect programming language runtimes (Node.js, Python, Go, Java) and frameworks (Next.js, Vite, Django, Flask).
- **Cost Forecasting**: Computes real-time AWS infrastructure cost projections and assigns optimal CPU/Memory serverless specifications before build execution.

### ⚡ 3. Real-Time Telemetry & Autonomous AI Remediation
- **Server-Sent Events (`EventSource`)**: Streams live terminal logs directly from remote container build engines into the user's web dashboard with millisecond precision.
- **Autonomous One-Click Fix Engine**: AI diagnostic engine with **16 deterministic rules + OpenAI LLM fallback** inspects container build failures (peer dependency conflicts, TypeScript errors, port conflicts, missing dependencies), displays heuristic confidence scores (85-99%), and applies one-click automated fixes directly to pipeline configuration (`POST /api/v1/build/apply-fix`).
- **Self-Healing Retry Loop**: Automatically applies safe fixes and retries builds up to 2 times without user intervention.

### 🐳 4. Zero-Config Builds (Vercel-Style) & ECR Registry
- **Vercel-Like Resilience**: Deploys successfully even with TypeScript errors, missing build scripts, or incomplete dependencies. Build failures become warnings, not blockers.
- **Intelligent Runtime Fallbacks**: Node.js projects auto-execute TypeScript files directly via `tsx` if build fails. Python projects skip incompatible dependencies and continue. **"It just works"** philosophy.
- **Framework Detection**: Auto-detects Next.js, Vite, NestJS, FastAPI, Django, Flask, and applies optimal build strategies.
- **Namespaced ECR Tagging**: Images tagged as `u{userId}/p{projectId}:{buildId}` for per-tenant isolation. Automated lifecycle policy keeps last 5 images per project, expires untagged images after 7 days.
- **Multi-Runtime Support**: Node.js, Python, Go, Java (Maven + Gradle) with intelligent fallback strategies.

### ☁️ 5. Serverless ECS Fargate Deployment
- **Zero Idle Infrastructure**: Provisions dedicated AWS ECS Fargate serverless tasks on demand within `microps-tenant-cluster` (256 CPU, 512 MB memory).
- **Collision-Resistant Naming**: Target groups, services, and task families use SHA-256 hash-based naming to prevent collisions even with similar project names.
- **Automated Idle Scale-to-Zero**: Background job scales inactive services to `desiredCount=0` after 15 minutes of inactivity (configurable), reducing costs for free-tier users.
- **Health Checks & ALB Attachment**: Seamlessly attaches active containers to AWS Application Load Balancer with per-tenant subdomains (`tenant-{userId}-{projectName}.microps.in`).

### 🔐 6. Bring Your Own Cloud (BYOC) via OIDC
- **Zero-Trust Architecture**: Deploy directly to your own AWS account without sharing AWS access keys.
- **GitHub Actions Integration**: MicrOps automatically injects a bespoke GitHub Actions workflow into your repository using secure `sts:AssumeRoleWithWebIdentity` OIDC flows.

### 💻 7. MicrOps CLI (`microps-cli`)
- **Native Terminal Experience**: Interact with your infrastructure directly from your IDE. Run `npm i -g microps-cli` to use `microps login`, `microps projects`, and `microps link` to rapidly connect and bind microservices to your AWS environment.

### 🛡️ 8. API Rate Limiting & Security
- **Dual-Layer Protection**: Nginx edge rate limiting (10 req/s general, 5 req/s auth) + Express application-level limits (100 req/15min general, 10 req/15min auth).
- **Credential Stuffing Prevention**: Stricter limits on `/auth/login` and `/auth/signup` endpoints.
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, X-XSS-Protection, Referrer-Policy enabled.

### 🧪 9. Production-Grade Testing
- **38 Automated Tests**: 21 unit tests + 17 integration tests covering diagnostic engine, ECR tagging, naming utilities, and build pipeline logic.
- **Zero Test Failures**: All tests passing in CI, with coverage for auto-fix scenarios and error handling.

---

## 🏛️ System Architecture Overview

```mermaid
graph TD
    %% User Interfaces
    User((User / Developer))
    WebUI[MicrOps Dashboard<br/>React + Vite]
    CLI[MicrOps CLI<br/>microps-cli]

    %% External SaaS
    GitHub[GitHub API / OAuth]
    Stripe[Stripe Billing]
    OpenAI[OpenAI Diagnostics]
    NeonDB[(Neon PostgreSQL)]
    Redis[(Redis Cache / BullMQ)]

    %% MicrOps Core Backend
    subgraph MicrOpsCore ["MicrOps Backend (EC2)"]
        API[Express API Gateway]
        AuthSvc[Auth Service]
        ProjSvc[Project Service]
        DiagSvc[AI Diagnostic Engine]
        BuildWorker[BullMQ Build Worker]
    end

    %% AWS Native Infrastructure (MicrOps Hosted)
    subgraph MicrOpsCloud ["MicrOps AWS Account"]
        ECR[Amazon ECR<br/>microps-hq]
        ALB[Application Load Balancer]
        ECS[ECS Fargate Cluster<br/>microps-tenant-cluster]
    end

    %% Connections
    User -->|Uses| WebUI
    User -->|Uses| CLI
    WebUI <-->|REST API / SSE| API
    CLI <-->|REST API| API

    API <--> AuthSvc
    API <--> ProjSvc
    API <--> BuildWorker
    API <--> DiagSvc

    AuthSvc <--> GitHub
    ProjSvc <--> NeonDB
    BuildWorker <--> Redis
    BuildWorker <--> OpenAI
    ProjSvc <--> Stripe

    BuildWorker -->|1. Build & Push| ECR
    BuildWorker -->|2. Provision Task| ECS
    ALB -->|Routes Traffic| ECS
```

---

## 📁 Repository & Directory Structure

```
microps/production/
├── README.md                    # Primary project specification (This Document)
├── AWS_ARCHITECTURE.md          # Exhaustive AWS infrastructure & topology guide
├── LOCAL_ARCHITECTURE.md        # Code structure, data flow & class diagrams
├── TECH_STACK_SERVICES.md       # Specification of frameworks, tools & cloud services
├── ERRORS_LOGS.md               # Chronological debugging log & terminal command history
├── DEPLOYMENT_ROADMAP.md        # Step-by-step production rollout & verification checklist
├── ZERO_CONFIG_BUILDS.md        # Vercel-style resilient builds documentation
├── RATE_LIMITING.md             # API rate limiting configuration & troubleshooting
├── backend/                     # Node.js / Express 4 / TypeScript Backend API
│   ├── src/
│   │   ├── app.ts               # Express configuration, rate limiting, security headers
│   │   ├── server.ts            # Port 8000 entrypoint listener
│   │   ├── controllers/         # Auth, Preflight, Projects, Build & Billing controllers
│   │   ├── services/
│   │   │   ├── build/           # Builder (BullMQ), Deploy (ECS), GitHub Actions provider
│   │   │   ├── diagnostics/     # 16-rule diagnostic engine + OpenAI fallback
│   │   │   └── preflight/       # Framework detection & cost oracle
│   │   ├── repository/          # Postgres database access (`pg` pool)
│   │   ├── utils/               # Naming (ECR/TG), Event bus, AES-GCM encryption
│   │   ├── __tests__/           # 38 automated tests (unit + integration)
│   │   └── jobs/                # Idle scaler cron job
│   └── package.json
├── frontend/                    # React 18 / Vite 6 / Tailwind CSS SPA Dashboard
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/       # OverviewSection & DeploymentControlCenter
│   │   │   ├── deploy/          # 9 deployment sub-components (SSE streaming)
│   │   │   ├── landing/         # HeroSection, Plasma & high-converting landing
│   │   │   ├── settings/        # Profile & security settings
│   │   │   ├── billing/         # 4-tier pricing (Free/Pro/Ultra/Enterprise)
│   │   │   └── ui/              # Design system primitives
│   │   ├── pages/               # Application views (Dashboard, Login, Signup)
│   │   ├── lib/api.ts           # HTTP client with JWT Bearer + rate limit headers
│   │   └── store/               # Zustand state stores
│   └── package.json
├── infra/
│   ├── nginx/
│   │   ├── microps.conf         # Production nginx config with rate limiting
│   │   ├── DEPLOYMENT_GUIDE.md  # Nginx configuration guide
│   │   └── README.md            # Quick reference
│   ├── ecr/
│   │   ├── lifecycle-policy.json # ECR image retention rules
│   │   └── DEPLOYMENT_GUIDE.md   # ECR setup & troubleshooting
│   └── github-runner-vault-workflow/
│       ├── builder.yml           # Updated workflow with correlationId
│       └── UPDATE_INSTRUCTIONS.md
└── cli/                         # MicrOps CLI tool (npm package)
    ├── bin/microps.js           # CLI entry point
    └── src/commands/            # login, projects, repos, link, deploy
```

---

## 🚀 Quickstart & Setup Guide

### 1. Local Development Setup
Prerequisites: Node.js 20+, Docker (for Redis), PostgreSQL.

```bash
# 1. Clone repository
git clone https://github.com/codesbysaravana/Microps.git
cd Microps/production

# 2. Start local Redis instance via Docker
docker run -d --name microps-redis -p 6379:6379 redis:latest

# 3. Install dependencies and run both Backend & Frontend concurrently
npm run install:all
npm run dev
```

### 2. Production AWS Deployment Verification
To test live deployment pipelines against the production Elastic IP:
```bash
# Execute integration test against live platform
node -e "
const http = require('http');
async function runTest() {
  const email = 'test_' + Date.now() + '@microps.in';
  await fetch('http://13.238.226.195/api/v1/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'Password123!', name: 'Test User' })
  });
  const loginRes = await fetch('http://13.238.226.195/api/v1/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'Password123!' })
  });
  const token = (await loginRes.json()).data.token;
  
  http.get('http://13.238.226.195/api/v1/build/stream?token=' + token, (res) => {
    res.on('data', (c) => console.log('>>> SSE:', c.toString().trim()));
  });

  setTimeout(async () => {
    await fetch('http://13.238.226.195/api/v1/build/deploy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({
        repoUrl: 'https://github.com/codesbysaravana/portfolio',
        branch: 'main',
        buildCommand: 'npm run build',
        projectName: 'portfolio'
      })
    });
  }, 2000);
}
runTest();
"
```

---

## 📚 Documentation Ecosystem

### Core Architecture
- **[AWS Architecture Specification](AWS_ARCHITECTURE.md)**: Cloud network topology, VPC subnets, security groups, IAM least privilege, and Nginx reverse proxy architecture.
- **[Local Architecture Specification](LOCAL_ARCHITECTURE.md)**: Class diagrams, data flow lifecycles, and environment variable references.
- **[Tech Stack & Cloud Services Specification](TECH_STACK_SERVICES.md)**: Detailed breakdown of frontend/backend packages, libraries, AWS services, and DevOps tooling.
- **[Deployment Roadmap](DEPLOYMENT_ROADMAP.md)**: Step-by-step production rollout plan and live verification status.

### Build & Deploy
- **[Zero-Config Builds (Vercel-Style)](ZERO_CONFIG_BUILDS.md)**: How MicrOps deploys projects even with TypeScript errors, missing build scripts, or incomplete dependencies. Framework detection, intelligent fallbacks, and runtime strategies.
- **[ECR Tagging & Lifecycle Guide](infra/ecr/DEPLOYMENT_GUIDE.md)**: Namespaced image tagging, lifecycle policies, and per-tenant isolation.
- **[Nginx Configuration Guide](infra/nginx/DEPLOYMENT_GUIDE.md)**: Reverse proxy setup, rate limiting, HTTPS, and troubleshooting.

### Security & Operations
- **[API Rate Limiting](RATE_LIMITING.md)**: Dual-layer rate limiting (Nginx + Express), configuration, tuning, and security considerations.
- **[Error & Debugging Command Log](ERRORS_LOGS.md)**: Chronological error logs, root cause analysis, and exact terminal commands used during live debugging.

### Testing
- **Integration Tests**: `backend/src/__tests__/integration/` — 38 automated tests covering diagnostic engine, ECR tagging, and naming utilities.

---

## 🚀 Recent Platform Improvements

### v2.3.0 (January 2026) - Zero-Config & Resilience Update
- ✅ **Vercel-Style Builds**: Projects deploy successfully even with TypeScript errors, missing build scripts, or incomplete dependencies
- ✅ **38 Automated Tests**: Comprehensive test coverage for build pipeline, diagnostic engine, and naming utilities
- ✅ **API Rate Limiting**: Dual-layer protection (Nginx + Express) against DDoS and credential stuffing
- ✅ **Namespaced ECR Tagging**: `u{userId}/p{projectId}:{buildId}` format with automated lifecycle policies
- ✅ **Collision-Resistant Naming**: SHA-256 hash-based target group and service names
- ✅ **Build Concurrency**: Fixed GitHub Actions run correlation for true parallel builds (up to 5 concurrent)
- ✅ **Intelligent Runtime Fallbacks**: Direct TypeScript execution via `tsx`, Python auto-reload, framework auto-detection
- ✅ **Config-as-Code**: Nginx configuration now version-controlled and auto-deployed

---
*Engineered with precision for autonomous cloud orchestration on AWS.*
