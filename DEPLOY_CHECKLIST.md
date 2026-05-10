# Vercel 部署检查清单

## 部署前准备

- [ ] 执行 `cp step1-intro.html index.html` 设置入口文件
- [ ] package.json 已更新
- [ ] vercel.json 已创建
- [ ] 所有图片资源在正确位置
  - [ ] 引导页/1.png, 引导页/2.png
  - [ ] 场景页/1/*, 场景页/2/*, 场景页/3/*, 场景页/4/*, 场景页/5/*
  - [ ] 交互页/2/*, 交互页/3/*, 交互页/4/*, 交互页/5/*

## 部署命令

```bash
# 方式一：Vercel CLI
npm i -g vercel
vercel login
vercel

# 方式二：Git + Vercel
git init
git add .
git commit -m "Initial commit"
gh repo create braindance-portfolio --public --push --source=.
# 然后在 Vercel 网站导入项目
```

## 部署后验证

- [ ] 访问 https://yourname.vercel.app 能正常加载
- [ ] 阶段一（个人简介）显示正常
- [ ] 按任意键进入阶段二（操作指南）
- [ ] 按任意键进入阶段三（主界面）
- [ ] 场景1-5切换正常
- [ ] 记忆图片可点击打开弹窗
- [ ] 弹窗内容显示完整（中文/英文）
- [ ] 连线可点击触发弹窗
- [ ] 图片放大功能正常
- [ ] 语言切换正常

## 自定义域名设置

在 Vercel Dashboard 中：
1. 选择项目 → Settings → Domains
2. 添加 `yourname.vercel.app`
3. 等待 SSL 证书自动配置（约1-2分钟）

## 故障排除

### 图片不显示
- 检查路径是否为相对路径（`场景页/1/1.png`）
- 确保文件夹名大小写正确

### 404 错误
- 确认 index.html 存在
- 检查 vercel.json 路由配置

### 构建失败
- 检查 package.json 中 build 脚本
- 查看 Vercel 部署日志
