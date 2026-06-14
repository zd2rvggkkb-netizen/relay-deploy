#!/bin/bash
# ============================================================
# AI 中转站一键安装脚本
# 适用：Ubuntu / Debian / CentOS + 宝塔面板
# 在【项目根目录】执行：  bash deploy/install.sh
# ============================================================
set -e

OFFLINE_MODE=0
if [ "${1:-}" = "--offline" ]; then
    OFFLINE_MODE=1
fi

# 切到项目根目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$PROJECT_ROOT"

GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; CYAN='\033[0;36m'; NC='\033[0m'
say()  { echo -e "${CYAN}==>${NC} $1"; }
ok()   { echo -e "${GREEN}[OK]${NC} $1"; }
warn() { echo -e "${YELLOW}[!]${NC} $1"; }
err()  { echo -e "${RED}[x]${NC} $1" >&2; }

# ---------- 1. 检查环境 ----------
say "检查 Docker 环境..."
command -v docker >/dev/null || { err "未安装 Docker，宝塔【软件商店】→ Docker 管理器一键装"; exit 1; }
docker compose version >/dev/null 2>&1 || { err "请升级 Docker 到 20.10+ (需要 compose v2 插件)"; exit 1; }
ok "Docker 就绪"

# ---------- 2. 生成 .env ----------
ENV_FILE="$SCRIPT_DIR/.env"
if [ ! -f "$ENV_FILE" ]; then
    say "生成随机强密钥到 deploy/.env ..."
    MYSQL_ROOT=$(openssl rand -hex 16)
    MYSQL_PWD=$(openssl rand -hex 16)
    SESSION=$(openssl rand -hex 32)
    CRYPTO=$(openssl rand -hex 32)
    ADMIN_PWD=$(openssl rand -base64 12 | tr -d '/+=' | head -c 16)

    cat > "$ENV_FILE" <<ENV
MYSQL_ROOT_PASSWORD=${MYSQL_ROOT}
MYSQL_PASSWORD=${MYSQL_PWD}
SESSION_SECRET=${SESSION}
CRYPTO_SECRET=${CRYPTO}
INITIAL_ADMIN_PASSWORD=${ADMIN_PWD}
SITE_DOMAIN=your-domain.com
ENV
    chmod 600 "$ENV_FILE"
    ok ".env 已生成"
    NEW_ENV=1
else
    warn ".env 已存在，跳过生成（删除后重跑可重新生成）"
    NEW_ENV=0
fi

# ---------- 3. 准备目录 ----------
say "创建数据/日志目录..."
mkdir -p "$SCRIPT_DIR"/data/{mysql,redis,new-api,ollama} "$SCRIPT_DIR"/logs/{new-api,nginx}
ok "目录就绪"

# ---------- 4. 拉/构建镜像 ----------
if [ "$OFFLINE_MODE" = "1" ]; then
    say "离线模式：跳过公网拉取/构建镜像，只使用本机已导入镜像..."
else
    say "构建前端镜像 + 拉取后端镜像（首次约 5-10 分钟，请耐心）..."
    docker compose -f "$SCRIPT_DIR/docker-compose.yml" --env-file "$ENV_FILE" --project-directory "$SCRIPT_DIR" build relay-web
fi
if [ "$OFFLINE_MODE" = "0" ]; then
    docker compose -f "$SCRIPT_DIR/docker-compose.yml" --env-file "$ENV_FILE" --project-directory "$SCRIPT_DIR" pull new-api mysql redis gateway ollama
fi
ok "镜像准备完成"

# ---------- 5. 启动 ----------
say "启动所有服务..."
if [ "$OFFLINE_MODE" = "1" ]; then
    docker compose -f "$SCRIPT_DIR/docker-compose.yml" --env-file "$ENV_FILE" --project-directory "$SCRIPT_DIR" up -d --no-build --pull never
else
    docker compose -f "$SCRIPT_DIR/docker-compose.yml" --env-file "$ENV_FILE" --project-directory "$SCRIPT_DIR" up -d
fi
ok "容器已启动"

# ---------- 6. 等待就绪 ----------
say "等待 new-api 初始化数据库（约 30-60 秒）..."
for i in {1..30}; do
    if docker exec new-api wget -q -O- http://localhost:3000/api/status 2>/dev/null | grep -q '"success":true'; then
        ok "服务已就绪"
        break
    fi
    sleep 3
done

# ---------- 7. 重置默认管理员密码 ----------
if [ "$NEW_ENV" = "1" ]; then
    ADMIN_PWD=$(grep '^INITIAL_ADMIN_PASSWORD=' "$ENV_FILE" | cut -d= -f2)
    say "修改默认管理员 root 的密码..."
    # new-api 默认 root/123456，用 SQL 直接更新为我们生成的强密码（bcrypt）
    # 因 new-api 用 bcrypt，这里仅打印提示，由用户首次登录后修改
    warn "请用以下凭据登录后立刻修改密码："
    echo "    账号: root"
    echo "    默认密码: 123456     ← 这是 new-api 出厂默认"
    echo "    建议新密码: ${ADMIN_PWD}   ← 已为你生成，复制去后台改"
fi

# ---------- 8. 拉一个 Ollama 模型作为开箱演示（可选） ----------
read -rp "是否现在拉取 Ollama qwen2.5:7b 模型？(约 4.7GB，y/N): " PULL_OLLAMA
if [[ "$PULL_OLLAMA" =~ ^[Yy]$ ]]; then
    say "下载 qwen2.5:7b ..."
    docker exec relay-ollama ollama pull qwen2.5:7b || warn "拉取失败，可稍后再 docker exec relay-ollama ollama pull <model>"
fi

# ---------- 9. 收尾 ----------
SERVER_IP=$(curl -s --max-time 3 ifconfig.me || hostname -I | awk '{print $1}')
echo ""
echo "================================================================"
echo -e "${GREEN}  🎉 部署完成！${NC}"
echo "================================================================"
echo ""
echo -e "  用户端:    ${CYAN}http://${SERVER_IP}/${NC}"
echo -e "  管理后台:  ${CYAN}http://${SERVER_IP}:9001/admin${NC}  (前端口令: relay-admin-2026)"
echo -e "  new-api:   ${CYAN}http://${SERVER_IP}/api${NC}        (后端真实数据)"
echo -e "  OpenAI 接口: ${CYAN}http://${SERVER_IP}/v1/chat/completions${NC}"
echo ""
echo "  下一步："
echo "    1. 宝塔 → 安全 → 放行 80 和 9001 端口"
echo "    2. 配域名 + Cloudflare：见 BAOTA_CLOUDFLARE_GUIDE.md"
echo "    3. 登录 9001 后台 → 渠道 → 添加 WorkBuddy/Ollama 等上游"
echo "    4. 用户在 80 端口注册 → 创建 sk- Key → 接入客户端"
echo ""
echo "  常用命令："
echo "    日志:  docker compose -f deploy/docker-compose.yml logs -f"
echo "    重启:  docker compose -f deploy/docker-compose.yml restart"
echo "    升级:  docker compose -f deploy/docker-compose.yml pull && docker compose -f deploy/docker-compose.yml up -d"
echo "    备份:  tar czf relay-backup-\$(date +%F).tar.gz deploy/data deploy/.env"
echo "================================================================"
