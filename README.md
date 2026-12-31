# Game Privacy Policy

一个无框架、无构建步骤的静态英文隐私政策页面，可直接部署到 Vercel。游戏名称通过 URL 查询参数 `name` 动态显示，不需要为每个游戏复制页面。

## 使用

部署后可使用以下地址：

```text
https://你的域名/index.html?name=Cable%20Untangle
https://你的域名/?name=Cable%20Untangle
```

将 `Cable%20Untangle` 换成其他游戏名即可。`%20` 表示空格；也可以传入驼峰形式（例如 `CableUntangle`），页面会自动显示为空格分隔的名称。其他特殊字符需要进行 URL 编码，例如：

```text
https://你的域名/?name=My%20Puzzle%20Game
```

未提供 `name` 或参数为空白时，默认显示 `Cable Untangle`。页面通过 `textContent` 设置名称，不会把查询参数当作 HTML 执行。

## 上线前配置

编辑 `config.js`：

- `developerName`：Google Play 商品详情中显示的开发者或运营主体名称；
- `contactEmail`：隐私咨询和数据删除请求邮箱；
- `contactUrl`：未填写邮箱时使用的联系方式页面；
- `lastUpdated`：隐私政策更新日期，修改政策内容时应同步更新。

## 本地预览

```bash
python3 -m http.server 8080
```

打开 <http://localhost:8080/?name=Cable%20Untangle>。

也可以直接用浏览器打开 `index.html`，但使用本地 HTTP 服务更接近线上环境。

## 部署到 Vercel

若项目已连接 GitHub 仓库，提交并推送到生产分支（通常是 `main`）后，Vercel 会自动创建部署。查看 **Vercel → 项目 → Deployments**，确认最新部署成功即可。

也可以在 Vercel 的 **Deployments** 页面找到最新部署，打开右侧菜单选择 **Redeploy**。一般不需要重新导入项目或修改构建设置。

## 复用注意事项

当前政策依据 Cable Untangle 所使用的自有统计 SDK 行为编写，涵盖设备与应用信息、随机标识、会话和关卡事件、崩溃诊断、本地存储及网络请求等。

它不能自动适配所有游戏。如果新游戏增加广告、广告 ID、账号登录、支付、第三方统计、推送、精准定位、通讯录或其他新的数据处理行为，必须同步修改 `index.html` 的政策正文，并更新 Google Play 的 Data safety 声明。仅修改 `name` 不会更新数据披露内容。

本页面不加载广告、第三方字体、统计脚本或追踪 Cookie；Vercel 等托管服务仍可能按其政策处理标准服务器和网络日志。

## iOS 产品页（2026-12-31）

Vercel routes 在静态文件前匹配 / 与 /index.html。仅 v=2 以及未传 v 的 Unplug Rush: Cable Puzzle 精确名称交给 api/policy.js，其他地址保留原静态页面。请使用 Vercel 部署，不要只上传静态文件。旧游戏链接固定用于 iOS，其他平台请显式使用原 v=1 或单独审核过的政策。

- /?name=Unplug%20Rush:%20Cable%20Puzzle
- /?v=2&type=ios&name=TidyFin:%20Photo%20Cleaner&ext=1
- /?v=2&type=ios&name=Unplug%20Rush:%20Cable%20Puzzle&ext=2

page 可选 privacy、terms、support、delete。lang 可选 en、zh-CN、zh-TW，默认按 Accept-Language 选择。新增产品需登记 ext、名称、平台及各语言正文，不接受自由拼接政策。暂未登记的 V2 平台返回 404。修改后运行 node test.cjs 并在部署环境核对入口。静态站点原 config.js 不控制新版页脚。
