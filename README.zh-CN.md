# Windows 应用锁使用指南：如何给电脑软件设置密码

**[下载中心 · macOS + Windows](https://woshiyemaozi.github.io/MakLock-Secure/zh-cn/apps/)** · [下载 macOS · DMG](https://github.com/woshiyemaozi/MakLock-Secure/releases/download/v1.5.4/Maclock-Secure-MacOS-1.5.4-universal.dmg)

[WinLock 中文官网](https://woshiyemaozi.github.io/WinLock/zh-cn/)

[简体中文](README.zh-CN.md) · [English](README.en.md) · [繁體中文](README.zh-TW.md) · [FAQ 中文](FAQ.md) · [FAQ English](FAQ.en.md)

**[下载 Windows x64 安装包 / Download MSI](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64.msi)** · [ZIP](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64-win11.zip) · [SHA-256](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/SHA256SUMS.txt) · [Releases](https://github.com/woshiyemaozi/WinLock/releases/tag/v8.0.4)

WinLock 8.0.4 适用于 Windows x64，已在 Windows 10 和 Windows 11 上测试。免费、本地运行，不需要注册。程序界面为简体中文。

## 安装和第一次加锁

1. 选择 MSI 安装程序。ZIP 内含相同的 MSI、中文说明和安装包校验值。不要将 GitHub 自动生成的 Source code 当成安装程序。
2. 安装后手动打开安装目录中的 WinLock.exe。安装会添加登录启动项。首次使用设置独立密码，至少 8 位，建议使用更长且不重复的密码。
3. 选择第一个桌面应用的 EXE。以后可以在「添加应用」增补其他程序。不要选择系统、远程管理或恢复工具。
4. 按 F7 后，桌面应被遮挡。点击遮挡层或按回车，输入密码即可恢复选中的全部应用。先在有人值守时测试，再用于远程办公。

## 根据场景设置

- 「应用与离座」分别设置单个应用和当前桌面的闲置时间。例如应用 15 分钟、整机 3 分钟。看视频或演示时可以临时暂停闲置遮挡。
- 「桌面遮挡」选择纯黑、时钟、壁纸或毛玻璃。临时遮挡没有密码保护，不能代替 F7。
- 「快捷键」点选输入框后直接按键。F6 呼出管理窗口，Ctrl + Alt + L 加锁应用，Ctrl + Alt + P 打开设置。冲突时请换一个组合。
- 「错误保护」每行对应一次连续错误。执行动作和冷却时间是两项不同的设置。建议选择延迟或冻结，避免误触重启。
- 通过手机连接电脑时，若输入法改变大小写或符号，直接点屏幕键盘。按住查看前先确认旁边无人。

## 升级、退出与卸载

右上角 × 只收起面板。升级前从托盘菜单验证退出，安装后检查原有列表和错误策略。卸载请用系统的应用管理功能；本地设置可能保留。忘记密码时不要反复试错，本机身份恢复只用于解除冷却。

[Privacy · 隐私 · 隱私](PRIVACY.md) · [Security · 安全](SECURITY.md)
