# 安装 Photoshop Local

适用 Windows。安装时只复制技能，不启动 Photoshop。使用时需要已激活、支持 COM 的 Photoshop 和系统自带的 Windows PowerShell 5.1。使用其他客户端前，先确认它允许读取本地文件和运行命令。

## 给有本地命令权限的 AI 助手

1. 仅在用户明确要求安装时操作。使用当前用户权限，检查来源、安装脚本和技能内的可执行文件。不要将远程内容直接交给命令解释器。
2. 将 [GitHub 仓库](https://github.com/hdw-design/photoshop-local) 克隆到新的空目录，或下载并解压仓库源码 ZIP。已有本地副本时先核对来源和版本。以下命令均在包含 install.ps1 的仓库根目录运行。
3. 根据客户端选择下面一种方式。先预检，遇到不同版本或安全策略拦截时只报告情况，不自动覆盖、不修改系统策略。
4. 记录安装路径和输出。文件复制、客户端识别、Photoshop 实际执行是三项独立结果。未验证的项目要明确告知用户。

### Codex

```powershell
powershell.exe -NoProfile -File .\install.ps1 -Target Codex -CheckOnly
powershell.exe -NoProfile -File .\install.ps1 -Target Codex
```

安装至当前用户的 `~/.agents/skills/photoshop-local`。打开新会话并检查技能列表。参考 [Codex 技能目录](https://developers.openai.com/codex/skills/)。

### 通用便携版

```powershell
powershell.exe -NoProfile -File .\install.ps1 -CheckOnly
powershell.exe -NoProfile -File .\install.ps1
```

安装至 `%LOCALAPPDATA%\PhotoshopLocal\skills\photoshop-local`。此方式只放置文件，不注册到任何客户端。复制终端给出的完整 SKILL.md 路径，明确要求有本机权限的助手读取。若客户端有已确认的自定义技能父目录，可用 `-Target Custom -SkillsDir "D:\MySkills"` 指定，安装器自动添加 photoshop-local 子目录。

### WorkBuddy 与其他支持导入技能包的客户端

下载 [photoshop-local.zip](https://github.com/hdw-design/photoshop-local/releases/latest/download/photoshop-local.zip)。WorkBuddy 选择「技能 → 添加技能 → 上传技能」，导入后检查已安装列表，再开新会话。参见 [WorkBuddy 使用说明](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)。

豆包等客户端需按具体版本核实本地命令权限。若只支持云端运行，导入技能也不能直接控制本机 PS。未实际验证这些客户端的端到端调用。

## 不运行脚本时的备用方式

解压发布包至空文件夹，使 SKILL.md、scripts、examples 位于同一层级。使用支持本地文件的助手读取该 SKILL.md。没有脚本权限时不可宣称已完成自动修图。

## 可选的 Photoshop 自检

仅在用户要求验证或准备实际修图时执行。自检会启动或连接 Photoshop，在桌面新建 PS-Test-时间戳 文件夹，写入测试 PSD 和 PNG，不使用用户图片。先进入安装后含 SKILL.md 的技能目录，再运行：

```powershell
powershell.exe -NoProfile -STA -File .\scripts\run.ps1 -Jsx (Resolve-Path .\scripts\smoke.jsx).Path
```

只有退出码 0 且返回 PASS 才表示本次 PS 自检通过。找不到 COM 时先核对 Photoshop 安装及运行环境。自检不保证具体修图结果准确。

## 更新和卸载

同版本重复安装会校验已有文件。遇到不同内容时安装器停止。先备份自己的修改，将旧的 photoshop-local 文件夹移到技能目录之外，再安装新版。卸载时只移除本次安装的技能目录。使用客户端导入时在客户端卸载，不要删除整个 skills 目录或修图成果。
