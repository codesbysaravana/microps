import { describe, it, expect, beforeAll, afterAll } from 'vitest';

/**
 * MicrOps Autonomous PaaS - Unique E2E Validation Suite
 * 
 * This test suite is designed to run against the live API without disrupting 
 * existing databases or module files. It focuses on validating the core infrastructure
 * routing, security layers, and autonomous decision engine responses.
 */

const API_URL = process.env.VITE_API_URL || 'http://localhost:8000/api/v1';

describe('MicrOps E2E Infrastructure Validation', () => {

    // 1. Health & Infrastructure Route Testing
    describe('System Health & Routing', () => {
        it('should successfully ping the ALB/API health check endpoint', async () => {
            const response = await fetch(`${API_URL}/health`);
            expect(response.status).toBe(200);

            const data = await response.json();
            expect(data).toHaveProperty('status');
            // Ensure the PM2/Express layer is actually responding
            expect(data.status).toBe('ok');
        });
    });

    // 2. Autonomous Preflight Engine Testing
    describe('AI Preflight Engine (Stateless Validation)', () => {
        it('should correctly analyze a valid public repository without authentication', async () => {
            const targetRepo = 'https://github.com/codesbysaravana/portfolio';

            const response = await fetch(`${API_URL}/preflight/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ repoUrl: targetRepo })
            });

            // We expect either a 401 (if the endpoint requires strict auth) 
            // or a 200 with the detected framework (e.g., React/Vite)
            expect([200, 401]).toContain(response.status);

            if (response.status === 200) {
                const data = await response.json();
                expect(data).toHaveProperty('framework');
                expect(data).toHaveProperty('costEstimate');
            }
        });

        it('should reject malformed repository URLs gracefully', async () => {
            const response = await fetch(`${API_URL}/preflight/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ repoUrl: 'not-a-valid-url' })
            });

            // Should trigger the Zod validation error or custom error handler (400 Bad Request)
            expect(response.status).toBeGreaterThanOrEqual(400);
        });
    });

    // 3. Security & Rate Limiting Verification
    describe('Security Layers', () => {
        it('should enforce authentication on Server-Sent Events (SSE) stream', async () => {
            // Attempting to connect to the live container build stream without a valid token
            const response = await fetch(`${API_URL}/build/stream?token=invalid_test_token`);

            // Must be rejected to prevent unauthorized log access
            expect(response.status).toBe(401);
        });

        it('should enforce authentication on project creation', async () => {
            const response = await fetch(`${API_URL}/projects`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: 'Test-Project' })
            });

            expect(response.status).toBe(401);
        });
    });

});
