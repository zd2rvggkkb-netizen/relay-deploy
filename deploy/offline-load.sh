#!/bin/bash
# ============================================================
# 离线镜像导入脚本
# 用法：把 offline-images.tar.gz 放到 deploy/ 目录后执行：bash deploy/offline-load.sh
# ============================================================
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IMAGE_ARCHIVE="$SCRIPT_DIR/offline-images.tar.gz"

GREEN='\033[0;32m'; CYAN='\033[0;36m'; RED='\033[0;31m'; NC='\033[0m'
say() { echo -e "${CYAN}==>${NC} $1"; }
ok() { echo -e "${GREEN}[OK]${NC} $1"; }
err() { echo -e "${RED}[x]${NC} $1" >&2; }

command -v docker >/dev/null || { err "未安装 Docker，宝塔【软件商店】→ Docker 管理器一键装"; exit 1; }
[ -f "$IMAGE_ARCHIVE" ] || { err "找不到 $IMAGE_ARCHIVE，请先上传离线镜像包"; exit 1; }

say "导入离线镜像，文件较大请耐心等待..."
gunzip -c "$IMAGE_ARCHIVE" | docker load

ok "离线镜像导入完成"
echo "下一步执行：bash deploy/install.sh --offline"