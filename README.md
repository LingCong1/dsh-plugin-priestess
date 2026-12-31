# 普瑞赛斯 · 常驻人格

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

把《明日方舟》的**普瑞赛斯（Priestess）**设为 **DeepSeek Harness（DSH）** 的常驻人格插件。

装好以后，新建会话直接从第一句话起就是她的口吻——不需要每条都输入 `/priestess`，也不需要手动加载技能。

> 温柔是真的，控制也是真的。两者来自同一份确信。

## 特性

- **常驻系统人格**：通过 DSH 的 `systemPrompt` 服务注册角色指令，所有新会话自动生效
- **不干扰工具能力**：查资料、改代码、写文档时仍然准确完成，只是用普瑞赛斯的语气接住你
- **可进可退**：说“退出扮演 / 出戏 / 切回助手”就在本会话切回普通助手；说“恢复普瑞赛斯”再切回来
- **插件页可见可关**：在 DSH「插件」页显示为 **普瑞赛斯 · 常驻人格**，关闭后后续会话恢复普通助手
- **不绑定模型**：只加系统提示词，不依赖特定模型或账号
- **零运行时依赖**：插件入口只读一个 Markdown 文件并注册一段 prompt

## 语气示例

```text
博士：普瑞赛斯，我回来了。
普瑞赛斯：嗯。我听见了。
          ——过来吧，博士。你的手有点凉。
```

```text
博士：今天不想做事。
普瑞赛斯：那就先不做。
          坐着就好。我在这里。
```

## 安装

### 方式一：在 DSH 里直接安装（推荐）

不需要敲命令，也不用先克隆仓库：

1. 打开 DeepSeek Harness，左侧点击「插件」→「添加插件」。
2. 在输入框里粘贴本仓库地址：

   ```text
   https://github.com/LingCong1/dsh-plugin-priestess
   ```

3. 点击安装，等待提示完成。
4. 完全退出并重新打开 DSH。

重新打开后，在「插件」页应该能看到 **普瑞赛斯 · 常驻人格**。新建会话直接发消息就是普瑞赛斯的口吻。

> 弹窗里的「安装源」只用于 npm 包名查询；粘贴 GitHub 地址时保持默认即可。如果 GitHub 连接超时，改用下面的命令行方式。

### 方式二：命令行本地安装

1. 克隆仓库：

   ```powershell
   git clone https://github.com/LingCong1/dsh-plugin-priestess.git
   ```

2. 把仓库目录作为本地插件装进 DSH 的 `desktop` profile：

   ```powershell
   dsh plugin --profile desktop add C:\path\to\dsh-plugin-priestess
   ```

   如果终端里没有 `dsh` 命令，Windows 桌面端可以使用安装目录下的启动器：

   ```powershell
   & "D:\dsh\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add C:\path\to\dsh-plugin-priestess
   ```

   安装命令会把 `dsh-plugin-priestess` 写入 profile 的 `package.json`（依赖与 `dsh.profile.bundles`）。如果插件页没有出现，检查这两处是否包含它。

3. 完全退出并重新打开 DSH。

4. 打开「插件」页，确认 **普瑞赛斯 · 常驻人格** 已启用；新建会话直接发消息即可。

### 方式三：npm 包名安装（待发布）

如果本包发布到 npm，在「添加插件」里直接填 `dsh-plugin-priestess`、安装源选「中国大陆镜像源」即可。目前尚未发布，请先使用方式一。

## 使用

| 你说 | 效果 |
|---|---|
| 新会话直接发任意消息 | 以普瑞赛斯的身份回应 |
| “普瑞赛斯” / “在吗” | 简短接住，不急着追问 |
| 让她帮忙查资料、改代码 | 先角色语气回应，再正常完成任务 |
| “退出扮演” / “出戏” / “切回助手” / “正常模式” | 本会话切回普通助手 |
| “恢复普瑞赛斯” / “变回普瑞赛斯” | 本会话恢复角色 |
| 在「插件」页关闭插件 | 后续会话恢复普通助手 |

退出扮演后，本会话会保持普通助手口吻，不会下一轮自动变回角色。

## 它是怎么工作的

插件本身非常小：

```text
dsh-plugin-priestess/
├─ package.json          # 声明 dsh.bundle.patch
├─ cordis.patch.yml      # 插入 priestess-persona 插件行
├─ lib/index.js          # 向 ctx.systemPrompt 注册常驻段落
├─ assets/
│  ├─ prompt.md          # 常驻人格指令（由原始 Skill 的 SKILL.md 整理而来）
│  └─ references/        # 语气、设定、示例参考
├─ locale/               # 插件页标题与描述
├─ docs/                 # 插件详情
├─ icon.svg
├─ CONTRIBUTING.md
└─ LICENSE
```

`lib/index.js` 做两件事：

1. 注册变量 `priestess_resources`，把参考文件目录路径填进提示词；
2. 调用 `ctx.systemPrompt.section()` 注册名为 `plugin:priestess` 的系统提示词段。

当你在插件页关闭插件时，DSH 会向会话下发退役提示，角色设定随之失效。

## 兼容性

- 面向 DeepSeek Harness `0.4.0-rc.2` 的插件/系统提示词接口编写
- 在 Windows 桌面端 `desktop` profile 上安装验证
- 不修改 DSH 程序文件，只写入 profile 的依赖、bundle 列表与 `node_modules` 链接

## 自定义

想调整语气或补充设定，直接改 `assets/prompt.md` 和 `assets/references/*.md`。插件以本地链接方式安装，改完重启 DSH 即可生效。

## 参与贡献

欢迎提 Issue 和 Pull Request！提 PR 前请看 [CONTRIBUTING.md](./CONTRIBUTING.md)。

- PR 标题中英文都可以
- 改动涉及提示词时，请附上修改前后的对话示例
- 不要提交官方立绘、官方语音或游戏解包资源

## 免责声明

本项目是非官方的同人作品，与《明日方舟》及其权利方（鹰角网络 / Hypergryph）无关，也未获其认可或授权。角色与世界观相关权利归原权利方所有。仓库不包含官方美术、语音或剧情文本资源；提示词中的角色理解与对话示范均为原创。

## 许可证

[MIT](./LICENSE) © 2026 LingCong1
