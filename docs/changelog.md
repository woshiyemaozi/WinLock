# WinLock · Release notes

## WinLock 8.0.4

The stable Windows x64 release keeps the existing password, application list and protection settings when upgrading. It fixes an application-list refresh race that could raise an `index` error while adding or removing an app, and includes regression coverage for both operations. Windows 10 and Windows 11 were verified before release.

The on-screen keyboard adds letter case, digits, symbols, backspace, input length and hold-to-reveal. Only reveal a password when nobody can see your screen.

## Settings

Settings are grouped by task. Each failure rule shows the attempt number, action and cooldown. Shortcut conflicts preserve previous bindings.

## Before upgrading

Exit the old version via the tray. Verify the installer checksum and review retained settings. The public release contains documentation and the verified Windows x64 installer package only; it does not contain application source code, user passwords, local configuration or runtime logs.

[WinLock 8.0.4](https://woshiyemaozi.github.io/WinLock/changelog/)
