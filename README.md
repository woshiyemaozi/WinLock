# WinLock

**Windows x64 · 5.1.0 Beta**　[中文使用指南](README.zh-CN.md) · [English guide](#english) · [下载 / Downloads](https://github.com/woshiyemaozi/WinLock/releases/tag/v5.1.0-beta)

离开座位时按 **F7** 遮住桌面。回来后，输入一次应用密码即可解锁所有选中的应用。每个应用独立计算闲置时间，手机远程操作时也可以直接点按屏幕键盘。

**[下载安装包（MSI）](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/WinLock-5.1.0-x64.msi)** · [完整分享包（ZIP）](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/WinLock-5.1.0-x64.zip) · [SHA-256](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/SHA256SUMS.txt)

这是未签名的测试版。本仓库仅发布说明与安装包，不包含程序源码。安装包不附带开发者的密码、应用列表或运行日志。使用时会在当前账户下生成本地配置与安全记录。请勿在反馈中上传真实密码、日志、地址或未打码的截图。

| 快捷键 / Shortcut | 操作 | Action |
| --- | --- | --- |
| F6 | 显示或收起管理窗口 | Show or hide the panel |
| F7 | 加锁并遮挡桌面 | Lock selected apps and cover the desktop |
| Ctrl + Alt + L | 全部应用加锁 | Lock selected apps |
| Ctrl + Alt + P | 打开设置 | Open settings |

遮挡不是文件加密，也不能代替 Windows 锁屏。请仅在本人管理的设备上使用。新装默认不启用重启，升级可能继承既有规则。启用错误重启可能导致未保存工作丢失、断线及待处理更新生效。

## English

WinLock is a local privacy tool for Windows x64. This repository distributes binaries and documentation only. The beta installer is unsigned and has not been independently audited.

1. Download the MSI above. In PowerShell, run `Get-FileHash .\WinLock-5.1.0-x64.msi -Algorithm SHA256` and compare the result with the checksum file. If upgrading, exit the old version from its tray menu first.
2. Install, then open WinLock.exe in the installation folder. The installer adds a Windows sign-in startup entry. On a new account, create a unique app password and select an application. Do not select system, recovery or remote management tools.
3. Press F7 to cover the desktop. Click the cover and use the on-screen keys if your remote keyboard layout differs. One successful verification unlocks the group. Idle timers run separately. Closing the panel minimizes it to the tray.
4. Review failure rules after upgrading. Restart actions are off on fresh installs but previous settings can carry over. Forced restarts can lose work, disconnect sessions or trigger pending OS updates. Avoid enabling them on servers.

### Privacy and limits

No personal configuration or historical logs are bundled. WinLock stores a password verifier, application paths, settings, cooldowns and security events locally under `%LOCALAPPDATA%\WinLockPreview`. The event history is capped at 300 entries and pruned on write after 30 days. Local data may remain after uninstall. Never post passwords, logs or identifying screenshots in issues.

Window hiding is not encryption or an OS security boundary. It cannot protect against administrators, the host operator, process termination, startup gaps, other sessions or screen capture. Use **Win + L** when leaving a sensitive device.
