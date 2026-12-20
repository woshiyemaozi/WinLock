# Windows App Locker FAQ

[简体中文](README.zh-CN.md) · [English](README.en.md) · [繁體中文](README.zh-TW.md) · [FAQ 中文](FAQ.md) · [FAQ English](FAQ.en.md)

## Is there a free app locker for PC?

Yes. Select the desktop executables you want to protect. WinLock hides their windows until you verify. Use separate Windows accounts for regular sharing.

## How do I lock Telegram Desktop or password protect Chrome?

Choose Telegram.exe or chrome.exe in 添加应用 and set an idle timeout. Chrome protection applies to the executable, not individual tabs.

## Does this work with every desktop app?

Telegram, Chrome and Jump Desktop have been tested. Check pop-ups, secondary windows and reopening with non-sensitive content before relying on other apps.

## Can I lock apps without locking my PC?

Use per-app timers and disable automatic desktop cover and delayed Windows lock. F7 remains available for manual protection.

## Do locked apps keep running?

WinLock hides windows rather than quitting programs. Transfers and notifications depend on the app, connection and power state.

## How can I hide the desktop automatically?

Enable desktop cover and set an idle timeout in 应用与离座. This is separate from the timer for each app.

## What happens after an RDP disconnect?

App access is revoked. Other remote tools may not trigger the same session events, so press F7 before leaving.

## Why does a password fail on a remote keyboard?

Layouts can change case or punctuation. Stop repeated attempts, check the hints and try the on-screen keys. Never share your password.

## Does WinLock encrypt files or replace Microsoft AppLocker?

No. It provides a window privacy lock, not file encryption or application execution control.

## Why is there a cooldown after restart?

Each rule has an action and a waiting period. Restarting does not reset the counter. Do not test by repeatedly submitting wrong passwords.

## Which file should I download?

Choose the MSI in Releases, not Source code. Use F6 for the panel, or the tray menu to verify and exit.

**[下载 Windows x64 安装包 / Download MSI](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/WinLock-5.1.0-x64.msi)** · [ZIP](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/WinLock-5.1.0-x64.zip) · [SHA-256](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/SHA256SUMS.txt) · [Releases](https://github.com/woshiyemaozi/WinLock/releases/tag/v5.1.0-beta)
