# WinLock · Windows 应用锁 / Free Windows App Locker

**[下载中心 · macOS + Windows](https://woshiyemaozi.github.io/MakLock-Secure/zh-cn/apps/)** · [下载 macOS · DMG](https://github.com/woshiyemaozi/MakLock-Secure/releases/download/v1.5.4/Maclock-Secure-MacOS-1.5.4-universal.dmg)

[官网 · Website](https://woshiyemaozi.github.io/WinLock/) · [简体中文官网](https://woshiyemaozi.github.io/WinLock/zh-cn/) · [繁體中文官網](https://woshiyemaozi.github.io/WinLock/zh-tw/)

[简体中文](README.zh-CN.md) · [English](README.en.md) · [繁體中文](README.zh-TW.md) · [FAQ 中文](FAQ.md) · [FAQ English](FAQ.en.md)

**给指定的电脑软件加密码，不用锁住整个 Windows 桌面。** 例如，你可以让闲置的 Telegram 自动上锁，继续在 Chrome 里工作。回来输入一次密码，就能解锁所有选中的应用窗口。

**Password protect individual Windows apps without locking your entire PC.** Each app has its own idle timer. Unlock the group with one password, or press F7 to cover your desktop when you step away.

**Windows 應用程式鎖**：替指定軟體上鎖，離座時一鍵遮住螢幕。[繁體中文操作指南](README.zh-TW.md)

**[下载 Windows x64 安装包 / Download MSI](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64.msi)** · [ZIP](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64-win11.zip) · [SHA-256](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/SHA256SUMS.txt) · [Releases](https://github.com/woshiyemaozi/WinLock/releases/tag/v8.0.4)

Windows x64 · 8.0.4 · 免费离线使用，无需注册 · Free, offline, no account · 未签名 / Unsigned

![WinLock Windows 应用锁：给指定程序加密码 / Password protect Windows apps](assets/banner.png)

## 只锁闲置的软件，还是遮住整张桌面？

- **还在工作**：把应用闲置设为 15 分钟。操作浏览器不会给其他受保护的聊天软件续时。应用可以继续在后台运行。
- **临时离开**：按 **F7** 加锁并遮挡桌面，或设置整机无操作多久后自动保护。重要设备请同时使用 **Win + L** 锁定 Windows。
- **远程办公**：RDP 断开时撤销应用授权。重新连接后需再次验证。手机键盘符号不一致时，可用 WinLock 自带的屏幕键盘。
- **共享电脑**：日常使用指定应用时减少旁人看到窗口的机会。若要把电脑借给他人，请使用独立 Windows 账户。

![模拟应用独立计时 / Per-app inactivity timers](assets/app-lock.png)

## Quick start · 三步开始

1. **Install / 安装** — Choose the MSI above. Run WinLock.exe after installation. 升级前从托盘正常退出旧版。
2. **Choose apps / 选择软件** — Set an app password and select a desktop EXE. 首次使用请选普通软件，不要选系统或远程管理工具。
3. **Try a lock / 试用** — Press F7, click the cover, then verify once to unlock the group. 点击遮挡层即可验证。关闭主窗口会收起到托盘。

| 按键 / Key | 功能 | Action |
|---|---|---|
| F6 | 显示或收起管理窗口 | Toggle the control panel |
| F7 | 全部加锁并遮挡桌面 | Lock apps and cover the desktop |
| Ctrl + Alt + L | 全部应用加锁 | Lock selected apps |
| Ctrl + Alt + P | 打开设置 | Open settings |

## 功能图解 / Feature gallery

以下均为模拟数据绘制的示意图，不是真实桌面截图。Illustrations use sample data. The 8.0.4 interface is in Simplified Chinese.

![F7 离座遮挡 / Desktop privacy screen](assets/privacy-screen.png)
![手机远程点按输入 / On-screen keyboard for remote access](assets/mobile-keyboard.png)
![按次数设置冷却时间 / Failed password attempts](assets/security-policy.png)
![应用与离座设置 / App and desktop timeouts](assets/settings.png)

## Windows 应用加密？先了解保护范围 / What does it protect?

WinLock 给应用窗口加密码，不加密 EXE、聊天记录、浏览器资料或其他文件。它不替代系统锁屏，也无法防御管理员或宿主机访问。新装默认不启用错误重启，升级可能保留旧策略。

WinLock hides app windows. It does not encrypt data or replace Windows authentication. This beta is distributed as binaries and documentation only. No application source code is published here.

[隐私说明 / Privacy](PRIVACY.md) · [安全边界与反馈 / Security](SECURITY.md) · [所有版本 / All releases](https://github.com/woshiyemaozi/WinLock/releases)
