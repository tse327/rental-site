# 安租（Anzu · 房租管理、水电抄表、收租软件）

安租是一款面向房东与物业管理者的房租水电抄表与收据管理系统，支持 **Windows 桌面版**、**移动端 APP** 与 **Excel 旗舰版**，采用本地 SQLite 存储、快照 AES 加密与 WebDAV 多机同步，不依赖开发者自建云端数据库。

- 官方网站：[www.anzu.net.cn](https://www.anzu.net.cn/)（备用：[anzu.net.cn](https://anzu.net.cn/)）
- 功能对比：[features.html](https://www.anzu.net.cn/features.html)
- 价格与售后：https://www.anzu.net.cn/pricing.html[cite: 1]
- 帮助中心：https://www.anzu.net.cn/help.html[cite: 1]
- 软件下载：https://www.anzu.net.cn/download.html[cite: 1]
- 联系我们：https://www.anzu.net.cn/contact.html[cite: 1]
- 站点地图：https://www.anzu.net.cn/sitemap.xml

## 核心功能

- **水电抄表**：快速录入每月水电读数，自动计算用量与费用[cite: 1]。
- **房租计费**：支持月租、押金、水电费与滞纳金等费用项目[cite: 1]。
- **租客档案**：记录租客信息、合同起止日期与联系方式[cite: 1]。
- **数据看板**：呈现入住率、应收实收、欠租统计与收入趋势[cite: 1]。
- **加密同步**：快照数据库 AES 加密，结合坚果云、OneDrive 或 WebDAV 进行多机同步[cite: 1]。

## 版本对比与状态

| 版本 | 适用场景 | 当前状态 | 说明 |
| :--- | :--- | :--- | :--- |
| Windows 桌面版 | 长期使用、房源与账单数据量较大 | 已上线 | 独立运行，功能完整[cite: 1] |
| Web 网页端 | 浏览器查看与管理 | 已上线 | 配合站点说明使用[cite: 1] |
| 移动端 APP（.NET MAUI） | 现场抄表、随时核对 | 开发 / 测试中 | 以官网与 Releases 公告为准[cite: 1] |
| Excel 旗舰版 | 零安装、自定义模板 | 可选方案 | 适合习惯表格工作流的房东[cite: 1] |

## 下载与安装说明

1. 前往 [软件下载页](https://www.anzu.net.cn/download.html) 或本仓库 **Releases** 获取对应安装包[cite: 1]。
2. 安装或解压后，先在本地完成基础档案与计费规则设置，再配置 WebDAV / 网盘同步路径[cite: 1]。
3. 若使用 GitHub Releases 分发安装包，建议在发布说明中附上 **SHA-256 校验值**与版本号，方便核对完整性。

## 数据安全与仓库边界

- 本仓库仅存放静态官网页面、`sitemap.xml` 与公开说明文档，不包含加密密钥、WebDAV 账号密码、签名证书或租客敏感数据。
- 同步前请先确认本地备份策略，避免多设备同时写入造成快照冲突。

## 联系与支持

- 邮箱：hui7up@msn.com[cite: 1]
- 微信：复制微信号 `HXL20130101` 或扫描官网页尾二维码[cite: 1]
