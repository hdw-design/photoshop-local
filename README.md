# Photoshop Local

给能访问本机文件、运行命令的 AI 助手用的 Windows Photoshop 技能包。通过 PowerShell、COM 和 JSX 操作本机 Photoshop，适合电商图片的精确编辑与脚本复用。

**预览版 · Windows · 需要已安装并能正常启动的 Photoshop**

## 把这句话发给你的 AI 助手

> 请帮我安装 https://github.com/hdw-design/photoshop-local 。阅读 INSTALL.md，检查代码和客户端能力后安装到当前用户目录。已有不同版本时停下来，不覆盖。告诉我安装位置、是否已被客户端识别，以及如何开始使用。暂时不要启动 Photoshop。

如果助手无法执行本地命令，可下载 [技能 ZIP](https://github.com/hdw-design/photoshop-local/releases/latest/download/photoshop-local.zip)，在支持本地技能包的客户端导入。只需导入这个文件，仓库的 Code → Download ZIP 是完整源码。

[安装、验证与卸载](INSTALL.md) · [技能规则](photoshop-local/SKILL.md) · [开发计划](ROADMAP.md)

## 目前能做什么

| 内容 | 当前状态 |
|---|---|
| 通过 Windows PowerShell 5.1 调用 Photoshop | 已提供调用脚本和独立自检 |
| 白底局部填色、擦除文字并保留线条 | 两个示例，须根据实际图片测量并调整坐标 |
| 工作副本、版本记录、成品验证 | 写在技能说明中的操作要求，部分步骤依赖助手执行 |
| 按表格替换 PSD 文字、套版、批量导出 | 规划中，尚无通用的固定脚本 |

例如，使用自己有权编辑的白底尺寸图，向助手说明：

> 请在工作副本上清除右下角的旧说明文字，保留尺寸线和箭头。先给我看选区预览，确认后再另存 PNG，保留原图。

便携安装时，将安装器输出的 SKILL.md 路径放在需求前面，让助手先读取它。请勿直接运行示例文件，示例路径和坐标仅作演示。

## 使用边界

- 需要能读写文件、执行本地命令的客户端。仅有网页聊天能力时，助手不能直接控制你的电脑。
- 安装脚本只在本地复制文件。执行器可运行本地 JSX，不是沙箱。运行前请审查脚本，限制文件访问范围。
- 本项目提供的示例不调用生图 API。AI 客户端可能消耗额度或将对话和预览发送至云端。请先确认数据使用设置。
- 只使用自有或获得授权的素材。输出需人工复核，尤其是尺寸、规格和价格。

## 反馈一个真实任务

欢迎在 [Issues](https://github.com/hdw-design/photoshop-local/issues) 描述最近一次重复修图工作、每批张数、现有做法、哪些区域绝不能改变以及如何验收。请使用自制或脱敏示例，勿上传客户信息、密钥或未公开的商业素材。
