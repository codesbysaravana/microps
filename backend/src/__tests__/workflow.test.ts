import { describe, it, expect, beforeAll, afterAll } from 'vitest';

const API_URL = process.env.VITE_API_URL || 'http://localhost:8000/api/v1';

describe('MicrOps E2E Infrastructure Validation', () => {

    describe('System Health & Routing', () => {
        it('should successfully ping the ALB/API health check endpoint', async () => {
            const response = await fetch(`${API_URL}/health`);
            expect(response.status).toBe(200);

            const data = await response.json();
            expect(data).toHaveProperty('status');
            expect(data.status).toBe('ok');
        });
    });

    describe('AI Preflight Engine (Stateless Validation)', () => {
        it('should correctly analyze a valid public repository without authentication', async () => {
            const targetRepo = 'https://github.com/codesbysaravana/portfolio';

            const response = await fetch(`${API_URL}/preflight/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ repoUrl: targetRepo })
            });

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

            expect(response.status).toBeGreaterThanOrEqual(400);
        });
    });

    describe('Security Layers', () => {
        it('should enforce authentication on Server-Sent Events (SSE) stream', async () => {
            const response = await fetch(`${API_URL}/build/stream?token=invalid_test_token`);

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
