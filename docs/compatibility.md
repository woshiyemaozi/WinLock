# WinLock · Compatibility and test results

## What has actually been tested?

Project tests on Windows 10 x64. These observations are version-specific, not an independent audit. The illustrations use fictional data.

## 4.1 · Independent timers

In a real 15-minute idle test, Telegram and Chrome were locked while Jump Desktop had six seconds left. It locked separately. Canceling the prompt kept the group locked.

## 5.0 R3 · Remote access

In an unlocked RDP session, disconnecting revoked app access and activated cover. Reconnecting showed the cover. F6, F7 and tray restore were also tested.

## 5.1 · Input and shortcuts

The owner confirmed mobile unlock. A second process held a shortcut on the test desktop. WinLock rejected the change and retained prior bindings. Automated tests covered typed symbols and cooldowns.

## Not verified

Windows 11, physical multi-monitor setups, sleep and resume, and every remote keyboard layout have not been individually verified.

[WinLock 5.1.0 Beta](https://woshiyemaozi.github.io/WinLock/compatibility/)
