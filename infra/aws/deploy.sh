#!/usr/bin/env bash
# Run on the server: ./deploy.sh <source_dir>. Builds an image tagged by timestamp, swaps the backend,
# health-checks it, and rolls back to the previous tag if it fails. Old images are kept for rollback.
set -euo pipefail
SRC=${1:-/opt/microps/src}; cd /opt/microps
NEW=$(date +%Y%m%d%H%M%S)
PREV=$(cat current_tag 2>/dev/null || echo "")

# Monitoring stack (Prometheus, Grafana, node-exporter). Never blocks or fails a backend deploy.
start_monitoring() {
  mkdir -p /opt/microps/monitoring && cp -r "$SRC/infra/monitoring/." /opt/microps/monitoring/ || return 0
  if [ -z "${GRAFANA_ADMIN_PASSWORD:-}" ]; then echo "[monitoring] GRAFANA_ADMIN_PASSWORD not set, skipping"; return 0; fi
  docker compose -f docker-compose.yml up -d --no-deps node-exporter prometheus grafana || { echo "[monitoring] start failed (ignored)"; return 0; }
  docker compose -f docker-compose.yml restart prometheus >/dev/null 2>&1 || true
}
docker build -t microps-backend:$NEW "$SRC/backend"
set -a; . /opt/microps/.env; set +a
export TAG=$NEW
docker compose -f docker-compose.yml up -d --no-deps backend postgres redis
for i in $(seq 1 30); do
  s=$(docker inspect -f '{{.State.Health.Status}}' microps-backend 2>/dev/null || echo none)
  if [ "$s" = healthy ]; then echo "$NEW" > current_tag; echo "[deploy] $NEW healthy"; start_monitoring || true; exit 0; fi
  sleep 5
done
echo "[deploy] $NEW unhealthy, rolling back to ${PREV:-none}"
if [ -n "$PREV" ]; then export TAG=$PREV; docker compose -f docker-compose.yml up -d --no-deps backend; fi
exit 1
