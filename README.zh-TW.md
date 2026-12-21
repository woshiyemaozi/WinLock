# Windows 應用程式鎖：替電腦軟體設定密碼

**[下載中心 · macOS + Windows](https://woshiyemaozi.github.io/MakLock-Secure/zh-tw/apps/)** · [下載 macOS · DMG](https://github.com/woshiyemaozi/MakLock-Secure/releases/download/v1.5.4/Maclock-Secure-MacOS-1.5.4-universal.dmg)

[WinLock 繁體中文官網](https://woshiyemaozi.github.io/WinLock/zh-tw/)

[简体中文](README.zh-CN.md) · [English](README.en.md) · [繁體中文](README.zh-TW.md) · [FAQ 中文](FAQ.md) · [FAQ English](FAQ.en.md)

**[下载 Windows x64 安装包 / Download MSI](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64.msi)** · [ZIP](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/WinLock-8.0.4-x64-win11.zip) · [SHA-256](https://github.com/woshiyemaozi/WinLock/releases/download/v8.0.4/SHA256SUMS.txt) · [Releases](https://github.com/woshiyemaozi/WinLock/releases/tag/v8.0.4)

WinLock 8.0.4 可在 Windows x64 離線使用，已於 Windows 10 和 Windows 11 測試。免註冊、免費使用。程式介面為簡體中文，本頁提供繁體中文操作說明。

## 安裝與首次設定

1. 下載未簽署的 MSI 安裝檔，或解壓縮 ZIP 取得相同的安裝檔與說明。GitHub 的 Source code 壓縮檔只有說明文件。
2. 安裝後從安裝資料夾執行 WinLock.exe，之後登入 Windows 會自動啟動。首次使用請設定至少 8 碼、不與其他帳號共用的密碼。
3. 選取第一個要上鎖的桌面程式執行檔。按「添加应用」可繼續新增。請勿加入系統、遠端管理或救援工具。
4. 按 F7 遮住螢幕，再點選遮罩輸入密碼。一次驗證即可解鎖清單內所有應用程式。先在電腦旁測試過，再用於遠端辦公。

## 離座與遠端桌面

- 「应用与离座」可分別設定程式與整台電腦的閒置時間。例如持續編輯文件時，閒置 15 分鐘的聊天視窗仍會上鎖。簡報期間可以暫停自動遮擋。
- 「桌面遮挡」可選純黑、時鐘、自訂桌布或霧面背景。臨時遮擋不需要密碼即可解除。
- 「快捷键」可自訂快速鍵。F6 顯示或隱藏面板，F7 離座保護，Ctrl + Alt + L 全部上鎖，Ctrl + Alt + P 開啟設定。
- 「错误保护」按連續輸錯次數排列。請分別核對動作及等待時間。建議使用延遲或凍結，避免誤觸重新啟動。
- 中斷 RDP 連線後，原有授權會撤銷。手機輸入法若改變大小寫或符號，可直接點選螢幕小鍵盤。

## 升級與移除

關閉視窗只會縮到通知區域。升級前請從通知區域驗證並結束程式，升級後核對原有規則。解除安裝後本機設定可能保留。驗證 Windows 身分只能解除等待，不能取代應用程式密碼。

[Privacy · 隐私 · 隱私](PRIVACY.md) · [Security · 安全](SECURITY.md)
