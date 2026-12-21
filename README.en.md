# How to password protect individual apps on Windows with WinLock

**[Download center · macOS + Windows](https://woshiyemaozi.github.io/MakLock-Secure/apps/)** · [Download macOS · DMG](https://github.com/woshiyemaozi/MakLock-Secure/releases/download/v1.5.4/Maclock-Secure-MacOS-1.5.4-universal.dmg)

[WinLock website](https://woshiyemaozi.github.io/WinLock/)

[简体中文](README.zh-CN.md) · [English](README.en.md) · [繁體中文](README.zh-TW.md) · [FAQ 中文](FAQ.md) · [FAQ English](FAQ.en.md)

**[下载 Windows x64 安装包 / Download MSI](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64.msi)** · [ZIP](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64-win11.zip) · [SHA-256](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/SHA256SUMS.txt) · [Releases](https://github.com/woshiyemaozi/WinLock/releases/tag/v8.0.4)

WinLock 8.0.4 is a free, offline Windows x64 app locker tested on Windows 10 and Windows 11. The interface is in Simplified Chinese. Use the labels below to find each control.

## Protect your first app

1. Download the unsigned MSI, or extract the ZIP for the same installer and Chinese notes. The GitHub source archives contain documentation only.
2. In PowerShell, run `Get-FileHash .\WinLock-8.0.4-x64.msi -Algorithm SHA256`. Compare the result with the MSI entry in the checksum file.
3. Install and open WinLock.exe from the installation folder. Setup adds a Windows sign-in startup entry. On first use, choose a unique app password of at least eight characters and select a normal desktop executable. Do not select system, recovery or remote administration tools.
4. Select **添加应用** to add another app. Press F7 to cover the desktop. Click the cover and verify once to unlock the group. Test this while you have local access.

## Configure the timers and shortcuts

- **应用与离座**: Set a per-app timeout and a separate desktop idle timeout. For example, leave a chat app idle for 15 minutes while working in a browser. The chat window locks independently. A presentation pause can suspend desktop idle cover.
- **桌面遮挡**: Choose black, clock, wallpaper or a blurred background. Temporary cover does not require a password to dismiss.
- **快捷键**: F6 toggles the panel, F7 locks and covers, Ctrl + Alt + L locks apps, and Ctrl + Alt + P opens settings. Select a field and press the new shortcut. If it conflicts, choose another combination.
- **错误保护**: Each row is one failed attempt. Action and cooldown are separate. Prefer a delay or freeze over restarting the PC.
- **Remote Desktop**: Disconnecting RDP revokes app access. Tap the built-in keyboard if a mobile layout changes characters. Hold-to-reveal makes the password visible to anyone watching.

## Upgrades and exit

Closing the panel minimizes it to the tray. Verify and exit from the tray before upgrading. Review retained rules afterward. Windows uninstall may leave local settings. Windows account verification can clear a cooldown, not replace your app password.

[Privacy · 隐私 · 隱私](PRIVACY.md) · [Security · 安全](SECURITY.md)
