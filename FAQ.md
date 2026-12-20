# Windows 应用锁常见问题

[简体中文](README.zh-CN.md) · [English](README.en.md) · [繁體中文](README.zh-TW.md) · [FAQ 中文](FAQ.md) · [FAQ English](FAQ.en.md)

## 电脑有没有像手机一样的应用锁？

有。WinLock 让你选择桌面 EXE，窗口上锁后需验证密码才能恢复。若其他人需要长期使用这台电脑，请另建 Windows 账户。

## 如何给 Telegram 电脑版或 Chrome 加锁？

在「添加应用」中选 Telegram.exe 或 chrome.exe，设置闲置时间。Chrome 按程序保护，不能只锁一个标签页。

## 能给微信、QQ 或办公软件设置密码吗？

可以尝试选择其桌面 EXE。先用非敏感窗口测试主窗口、弹窗和重开行为。已测试 Telegram、Chrome 和 Jump Desktop，其他软件不保证兼容。

## 怎么只锁软件，不锁整台电脑？

开启应用闲置计时，关闭自动桌面遮挡及延迟系统锁定。离座时仍可按 F7。

## 软件加锁后还能后台运行吗？

WinLock 隐藏窗口，不主动退出应用。下载或消息是否继续由对应应用、网络和电源状态决定。

## 如何让电脑无人操作时自动遮挡？

进入「应用与离座」，设置整机闲置时间，再开启「桌面遮挡」。这与单个应用的计时分开。

## 远程桌面断开后会怎样？

RDP 断开会撤销解锁授权。其他远程工具不一定触发同样的 Windows 会话事件，请先按 F7。

## 手机上同一密码有时输入错误怎么办？

先停止重复提交。检查大小写、空格和全角提示，改用点按键盘。不要在聊天、记事本或反馈中展示真实密码。

## 这是 Windows 应用加密软件吗？

如果你想给软件加一道密码锁，可以用 WinLock。它不加密应用数据、EXE 或文件夹，也不是微软的应用执行控制策略。

## 为什么设置了重启却还要等待？

每行同时定义动作与冷却时长，重启不会自动清零。不要通过重复输错测试，强制重启可能丢失工作。

## 怎么下载和退出？

从 Releases 选择 MSI，不要下载 Source code。按 F6 打开面板；真正退出请使用托盘菜单并验证。

**[下载 Windows x64 安装包 / Download MSI](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/WinLock-5.1.0-x64.msi)** · [ZIP](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/WinLock-5.1.0-x64.zip) · [SHA-256](https://github.com/woshiyemaozi/WinLock/releases/download/v5.1.0-beta/SHA256SUMS.txt) · [Releases](https://github.com/woshiyemaozi/WinLock/releases/tag/v5.1.0-beta)
