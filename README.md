# 锈骨作品集网站

这是《锈骨》作品集的 GitHub / Cloudflare Pages 部署版。网站本身是纯静态页面，附带一个零依赖构建脚本，以兼容 Cloudflare 默认执行的 `npm run build`。

本部署包已经完成以下处理：

- 只保留网页实际使用的 59 个资源文件
- 图片统一使用 WebP，视频使用压缩后的 MP4
- 删除重复素材、原始大图、脚本文档和旧 Git 历史
- 所有单文件均低于 GitHub 与 Cloudflare Pages 的静态资源限制
- `npm run build` 会把部署文件输出到 `dist/`

## 上传到 GitHub

请先解压交付 ZIP，再把解压后目录中的内容上传到一个新的空 GitHub 仓库。不要直接上传 ZIP 文件，因为 GitHub 和 Cloudflare 不会自动把 ZIP 解压成网站。

推荐使用 Git：

```bash
git init
git add .
git commit -m "Deploy Xiugu portfolio"
git branch -M main
git remote add origin <你的 GitHub 仓库地址>
git push -u origin main
```

也可以在 GitHub 仓库页面选择 `Add file` -> `Upload files`，一次上传解压目录内的全部文件和 `assets` 文件夹。

如果旧仓库曾经提交过大文件，即使后来删除，旧 Git 历史仍可能导致推送失败。此部署包不含 `.git`，建议用它新建仓库，不要复制旧仓库的 `.git` 文件夹。

## 部署到 Cloudflare Pages

在 Cloudflare Dashboard 中进入 `Workers & Pages`，创建 Pages 项目并连接刚才的 GitHub 仓库。构建设置如下：

- Framework preset: `None`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: 留空

保存后开始部署即可。仓库已包含 `package.json`、`build.mjs`、`wrangler.toml` 和 `_headers`。即使 Cloudflare 已经固定执行 `npm run build`，也可以直接成功构建。

也可以在本目录中使用 Wrangler 直接部署：

```bash
npm run build
npx wrangler pages deploy dist --project-name xiugu-portfolio
```

## 本地预览

直接打开 `index.html` 可以预览。也可以先生成与 Cloudflare 相同的构建产物：

```bash
npm run build
```

然后在 `dist` 目录运行本地静态服务：

```bash
cd dist
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

## 后续维护

新加入的单个静态资源请保持在 25 MiB 以下。原始视频、工程文件和未压缩图片不要提交到该仓库；建议保存在独立的素材目录或对象存储中。
