#!/bin/bash
# ============================================================
# 离线镜像包制作脚本
# 用法：在能访问 Docker Hub 的电脑/服务器上执行：bash deploy/offline-pack.sh
# 产物：deploy/offline-images.tar.gz，上传到国内服务器后用 offline-load.sh 导入
# ============================================================
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$PROJECT_ROOT"

GREEN='\033[0;32m'; CYAN='\033[0;36m'; NC='\033[0m'
say() { echo -e "${CYAN}==>${NC} $1"; }
ok() { echo -e "${GREEN}[OK]${NC} $1"; }

IMAGES=(
  "oven/bun:1.1-alpine"
  "nginx:1.27-alpine"
  "calciumion/new-api:latest"
  "mysql:8.0"
  "redis:7-alpine"
  "ollama/ollama:latest"
)

command -v docker >/dev/null || { echo "未安装 Docker" >&2; exit 1; }

say "拉取基础/后端镜像..."
for image in "${IMAGES[@]}"; do
  docker pull "$image"
done

say "构建 relay-web 前端镜像..."
docker build -f deploy/Dockerfile.web -t relay-web:offline .

say "打包镜像到 deploy/offline-images.tar.gz ..."
docker save "${IMAGES[@]}" relay-web:offline | gzip > "$SCRIPT_DIR/offline-images.tar.gz"

ok "已生成：$SCRIPT_DIR/offline-images.tar.gz"
echo "把 relay-deploy.zip 和 deploy/offline-images.tar.gz 一起上传到服务器，然后执行："
echo "  bash deploy/offline-load.sh"
echo "  bash deploy/install.sh --offline"