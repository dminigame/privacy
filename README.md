# Game Privacy Policy

一个无框架、无构建步骤的静态英文隐私政策页面，可直接部署到 Vercel。游戏名称通过 URL 查询参数 `name` 动态显示，不需要为每个游戏复制页面。

## 使用

部署后可使用以下地址：

```text
https://你的域名/index.html?name=Arrow2
https://你的域名/?name=Arrow2
```

将 `Arrow2` 换成其他游戏名即可。名称包含空格或特殊字符时需要进行 URL 编码，例如：

```text
https://你的域名/?name=Arrow%202
```

未提供 `name` 或参数为空白时，默认显示 `Arrow2`。页面通过 `textContent` 设置名称，不会把查询参数当作 HTML 执行。

## 上线前配置

编辑 `config.js`：

- `developerName`：开发者或运营主体名称；
- `contactEmail`：隐私咨询和数据删除请求邮箱，**上架 Google Play 前建议填写**；
- `contactUrl`：未填写邮箱时使用的联系方式页面，当前默认指向本仓库的 GitHub Issues；
- `lastUpdated`：隐私政策更新日期，修改政策内容时应同步更新。

## 本地预览

```bash
python3 -m http.server 8080
```

打开 <http://localhost:8080/?name=Arrow2>。

也可以直接用浏览器打开 `index.html`，但使用本地 HTTP 服务更接近线上环境。

## 部署到 Vercel

1. 在 Vercel 中选择 **Add New… → Project**，导入 `dminigame/privacy` 仓库。
2. Framework Preset 选择 **Other**。
3. Build Command 留空，Output Directory 留空（或填写 `.`）。
4. 点击 Deploy。无需环境变量，也无需安装依赖。

## 复用注意事项

当前政策依据 Arrow2 所使用的自有统计 SDK 行为编写，涵盖设备与应用信息、随机标识、会话和关卡事件、崩溃诊断、本地存储及网络请求等。

它不能自动适配所有游戏。如果新游戏增加广告、广告 ID、账号登录、支付、第三方统计、推送、精准定位、通讯录或其他新的数据处理行为，必须同步修改 `index.html` 的政策正文，并更新 Google Play 的 Data safety 声明。仅修改 `name` 不会更新数据披露内容。

本页面不加载广告、第三方字体、统计脚本或追踪 Cookie；Vercel 等托管服务仍可能按其政策处理标准服务器和网络日志。
