# AI 模型中转站 — 自托管部署包

一键部署一套带高端 UI + 真实后端 + 本地模型支持的 AI 模型中转网站，全部跑在你自己的服务器上。

## 这一套有什么

| 容器 | 作用 | 端口 |
|------|------|------|
| `relay-web` | Lovable 高端前端 + 管理后台 UI | 内网 8080 |
| `gateway` | Nginx 统一入口反向代理 | **80**(用户) / **9001**(后台) |
| `new-api` | 转发引擎（用户/Key/积分/渠道/日志） | 内网 3000 |
| `mysql` | 业务数据库 | 内网 3306 |
| `redis` | 缓存 + 限流 | 内网 6379 |
| `ollama` | 本地大模型推理服务（可选） | 内网 11434 |

## 服务器要求

- **8H8G** 起步（你的配置完美）；含 Ollama 大模型建议加内存或上 GPU
- Debian 11+ / Ubuntu 20+ / CentOS 7+，宝塔 7.7+
- Docker 20.10+（宝塔软件商店一键装）

## 部署（3 行命令）

```bash
# 1) 解压 zip 到服务器
unzip relay-deploy.zip -d /www/wwwroot/relay

# 2) 一键安装
cd /www/wwwroot/relay
bash deploy/install.sh

# 3) 浏览器打开
# 用户端:   http://你的IP/
# 管理后台: http://你的IP:9001/admin
```

完整图文操作（含 Cloudflare 配域名免备案）见 **[`BAOTA_CLOUDFLARE_GUIDE.md`](./BAOTA_CLOUDFLARE_GUIDE.md)**。

## 国内服务器拉不下镜像：离线部署

我这里的运行环境不能直接替你拉 Docker 镜像，但部署包已内置离线方案：

```bash
# 1) 在一台能正常访问 Docker Hub 的电脑/服务器上制作镜像包
bash deploy/offline-pack.sh

# 2) 上传 relay-deploy.zip + deploy/offline-images.tar.gz 到国内服务器

# 3) 国内服务器导入镜像并离线启动
bash deploy/offline-load.sh
bash deploy/install.sh --offline
```

离线模式不会再拉取公网镜像，也不会重新联网构建前端。

## 默认账号

| 入口 | 账号 | 密码 |
|------|------|------|
| 用户端注册 | 自己注册 | — |
| 管理后台前端口令 | — | `relay-admin-2026` |
| new-api 后台 | `root` | `123456` ← **立刻改** |

`install.sh` 会自动为你生成一个强密码，请复制到 new-api 后台的「个人设置」里更新。

## 接入上游渠道

后台 → 上游渠道：

- **WorkBuddy 官方账号池**：填 UID + 昵称 + JWT Token，自动签到、余额监控、低额度无感切换
- **本地 Ollama 模型**：Base URL 填 `http://ollama:11434`，点「探测模型」自动列出已 pull 的模型
- **OpenAI / Claude / Gemini / DeepSeek**：填 BaseURL + 一行一个 Key 自动轮询

## 用户怎么用你的站

```python
# OpenAI 兼容协议，任意客户端
client = OpenAI(
    base_url="https://你的域名/v1",
    api_key="sk-用户自己创建的令牌"
)
client.chat.completions.create(model="gpt-4o", messages=[...])
```
兼容 Cursor / NextChat / Cherry Studio / 沉浸式翻译 / OpenAI 官方 SDK。

## 日常运维

```bash
# 看日志
docker compose -f deploy/docker-compose.yml logs -f

# 重启某个服务
docker compose -f deploy/docker-compose.yml restart relay-web

# 升级 new-api
docker compose -f deploy/docker-compose.yml pull new-api
docker compose -f deploy/docker-compose.yml up -d new-api

# 备份所有数据
tar czf relay-backup-$(date +%F).tar.gz deploy/data deploy/.env

# Ollama 拉新模型
docker exec relay-ollama ollama pull qwen2.5:14b
docker exec relay-ollama ollama pull deepseek-r1:14b
docker exec relay-ollama ollama list      # 看已有模型
```

## 安全清单

- ☑ `.env` 权限 600（脚本自动设）
- ☑ MySQL/Redis/Ollama 不对公网暴露
- ☑ 后台走独立端口 9001，建议配 IP 白名单或 Cloudflare Zero Trust
- ☑ Cloudflare 橙色云开启 → 隐藏源 IP
- ☐ 后台 → 设置 → 开启「登录失败锁定」和「IP 限流」
- ☐ 改默认 root 密码

## 目录结构

```
relay-deploy.zip 解压后：
├── src/                       ← Lovable 前端源码（构建时用）
├── package.json
├── ... (整个 Lovable 项目)
└── deploy/
    ├── docker-compose.yml     ← 编排文件
    ├── Dockerfile.web         ← 前端镜像构建
    ├── install.sh             ← 一键安装脚本
    ├── .env                   ← 自动生成的密钥（首次安装后产生）
    ├── nginx/
    │   ├── gateway.conf       ← 统一入口反代
    │   └── new-api.conf       ← (备用) 单独 new-api 反代
    ├── data/                  ← 持久化数据（备份这个目录就够）
    ├── logs/                  ← 日志
    ├── BAOTA_CLOUDFLARE_GUIDE.md   ← 详细图文教程
    └── README.md              ← 本文件
```

## 上游致谢

- [Calcium-Ion/new-api](https://github.com/Calcium-Ion/new-api) — 转发引擎
- [ollama/ollama](https://github.com/ollama/ollama) — 本地推理
- 前端 UI 由 Lovable 自定义

有问题先看 `docker compose logs -f`，80% 的报错日志里写得明明白白。
