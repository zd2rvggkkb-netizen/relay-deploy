# 宝塔 + Cloudflare 完整部署手册

本手册带你从【刚买的 8H8G 国内服务器】走到【域名免备案访问 + HTTPS + 隐藏源 IP】的可用网站。

---

## 一、宝塔环境准备 (10 分钟)

### 1. 装 Docker
宝塔面板 → 软件商店 → 搜索 **Docker 管理器** → 安装。
完成后在终端执行 `docker -v && docker compose version` 应该都有版本号。

### 2. 装 Git（如果还没装）
宝塔 → 终端：
```bash
yum install -y git    # CentOS
apt install -y git    # Debian/Ubuntu
```

### 3. 放行端口
宝塔 → 安全 → 防火墙：
- 放行 **80**（用户端，必须）
- 放行 **9001**（管理后台，建议限源 IP）
- **不要**放行 3306 / 6379 / 11434（仅容器内网用）

---

## 二、上传项目并一键安装 (10 分钟)

### 1. 解压你下载的 zip 包到服务器

宝塔 → 文件 → 上传 `relay-deploy.zip` 到 `/www/wwwroot/` → 右键解压。
项目最终路径建议：`/www/wwwroot/relay/`

### 2. 一键安装

宝塔 → 终端：
```bash
cd /www/wwwroot/relay
bash deploy/install.sh
```

脚本会自动：
- 生成强密钥
- 构建前端镜像（首次约 5 分钟）
- 拉 new-api / MySQL / Redis / Ollama 镜像
- 启动全部服务
- 询问是否拉取 Qwen2.5:7b 模型（选 y 自动下载）

完成后看到：
```
用户端:   http://你的IP/
管理后台: http://你的IP:9001/admin
```
浏览器开 `http://你的IP/` 看到首页就成功了。

### 3. 修改默认密码

访问 `http://你的IP:9001/admin`：
- 前端口令：`relay-admin-2026`（在 `src/routes/admin.tsx` 里改）
- new-api 后台账号：`root / 123456` → **立刻**到「个人设置」改成 install.sh 输出的强密码

---

## 三、Cloudflare 配域名（免备案，5 分钟）

### 1. 域名指到 Cloudflare
- 域名注册商管理面板 → DNS 服务器改成 Cloudflare 给你的两个：
  `xxx.ns.cloudflare.com` / `yyy.ns.cloudflare.com`
- 等待生效（5-30 分钟）

### 2. 在 Cloudflare 加 A 记录
进入 Cloudflare → 你的域名 → DNS → Add record：
| Type | Name | Content        | Proxy   |
|------|------|----------------|---------|
| A    | @    | 你的服务器 IP  | **橙色云开启** |
| A    | api  | 你的服务器 IP  | **橙色云开启** |

橙色云 = 通过 CF CDN 代理，**自动隐藏源 IP + 免备案 + 免费 HTTPS**。

### 3. SSL/TLS 模式
Cloudflare → SSL/TLS → 总览 → 选 **「灵活 Flexible」**（最省事，回源走 HTTP 80 即可）。

也可以选「完全 Full」+ 在服务器加 Let's Encrypt 证书走 443，更稳。

### 4. 测试
浏览器开 `https://你的域名/` —— 自动 HTTPS、地址栏小锁、看不到你的 IP。

---

## 四、加固管理后台

后台暴露在 9001 端口，建议只让你自己访问：

**方法 A：Cloudflare Zero Trust（推荐）**
1. 在 CF DNS 加 `admin.你的域名` → 服务器 IP，开橙色云
2. Cloudflare → Zero Trust → Access → Applications → Add → Self-hosted
3. Application domain: `admin.你的域名`
4. 加 Policy: Email/GitHub 白名单 → 只有你能看到登录页

**方法 B：Nginx IP 白名单**
编辑 `deploy/nginx/gateway.conf` 的 9001 段，取消注释并填你的出口 IP：
```nginx
allow 1.2.3.4;
deny all;
```
重启：`docker compose -f deploy/docker-compose.yml restart gateway`

---

## 五、接入 WorkBuddy / Ollama / 其他渠道

登录 `http://你的域名:9001/admin` 或 `https://admin.你的域名`：

### WorkBuddy 官方账号池
1. 上游渠道 → WorkBuddy 官方账户池 → 「添加 WorkBuddy 账户」
2. 填 **UID + 昵称 + JWT Token**（从 WorkBuddy 浏览器登录后的 cookie/请求头里抓）
3. 一键签到 / 自动余额检测 / 余额低自动切换 已自动开启

### 本地 Ollama 模型
1. 上游渠道 → 其他上游渠道 → 添加渠道
2. 类型选 **Ollama 本地模型**
3. Base URL 填：`http://ollama:11434`（容器内网，绕过所有跨域问题）
4. 点「探测模型」→ 自动列出你已 pull 的所有模型
5. 拉新模型：`docker exec relay-ollama ollama pull qwen2.5:14b`

### OpenAI / Claude / DeepSeek 等
1. 类型选对应预设，Base URL 已自动带好
2. API Keys 一行一个，自动轮询
3. 保存 → 测试连接

---

## 六、备份与升级

### 备份（每周建议跑一次）
```bash
cd /www/wwwroot/relay
tar czf relay-backup-$(date +%F).tar.gz deploy/data deploy/.env
```
也可以让宝塔【计划任务】每天凌晨 3 点自动跑。

### 升级 new-api
```bash
cd /www/wwwroot/relay
docker compose -f deploy/docker-compose.yml pull new-api
docker compose -f deploy/docker-compose.yml up -d new-api
```

### 升级前端（你在 Lovable 改了 UI 后）
1. 重新下载 zip 覆盖 `/www/wwwroot/relay/src` 等源码
2. 重新构建：
   ```bash
   cd /www/wwwroot/relay
   docker compose -f deploy/docker-compose.yml build relay-web
   docker compose -f deploy/docker-compose.yml up -d relay-web
   ```

---

## 七、常见问题

| 现象 | 解决 |
|------|------|
| 浏览器 502 | `docker compose -f deploy/docker-compose.yml logs -f` 看哪个容器异常 |
| 前端 build 报内存不足 | 服务器 swap 加 4G：`fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile` |
| Ollama 跑得很慢 | 没 GPU 用 CPU 推理，建议只跑 7B 以下模型；有 NVIDIA 卡按 compose 注释里的方法加 GPU |
| Cloudflare 522 | 服务器没放行 80，或源站宕机 |
| 域名 ERR_TOO_MANY_REDIRECTS | CF SSL 模式错了，灵活 Flexible 模式下源站不要装 SSL |

---

🎉 部署完。有问题先看 `docker compose logs -f`，80% 的报错日志里都写清楚了。
