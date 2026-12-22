# Retro Game Clock 100

100種類のレトロゲーム風アニメーションとアナログ時計を組み合わせた時計です。Webブラウザー、Chrome / Edge 拡張機能、Android、M5Stack Tab5 で動きます。

**▶ ブラウザーで今すぐ試す: https://hortense667.github.io/retro_clock/**

現在のバージョン: **0.3.0**（Tab5 版は v1.0.5）

## ダウンロード

[Releases](https://github.com/hortense667/retro_clock/releases/latest) から入手できます。

| ファイル | 内容 |
| --- | --- |
| `RetroClock100_Android_0_3_0.apk` | Android アプリ（Android 8.0 以上） |
| `RetroClock100_Extension_0_3_0.zip` | Chrome / Edge 拡張機能 |
| `RetroGameClock100_Web_0_3_0.zip` | Web 版（PWA） |
| `RetroClockTab5_100_Deep_105.zip` | M5Stack Tab5 用 Arduino スケッチ |

## フォルダー構成

| フォルダー | 内容 |
| --- | --- |
| [`web/`](web/) | Web 版（PWA）。GitHub Pages で公開しています。ホーム画面に追加するとアプリのように使えます |
| [`extension/`](extension/) | Chrome / Edge 拡張機能 |
| [`android/`](android/) | Android アプリのソース（WebView + Java）。詳しくは [`android/README.txt`](android/README.txt) |
| [`tab5/`](tab5/) | M5Stack Tab5 用 Arduino スケッチ。詳しくは [`README.txt`](tab5/RetroClockTab5_100_Deep_105/README.txt) |

`games.js`、`render.js`、`themes.js`、`style.css` は `web/`、`extension/`、`android/assets/` で共通です。修正するときは3か所をそろえてください。

## Web 版

https://hortense667.github.io/retro_clock/ を開きます。ローカルで動かす場合は `web/` を任意の HTTP サーバーで配信してください。

## ブラウザー拡張機能

1. `extension/` フォルダー（または Releases の zip を展開したもの）を用意します。
2. Chrome / Edge の拡張機能管理ページで「デベロッパー モード」を有効にします。
3. 「展開して読み込み」を選び、そのフォルダーを指定します。

## Android

Releases の APK をインストールします。自分でビルドする場合は [`android/README.txt`](android/README.txt) を参照してください（署名鍵は含みません）。

## M5Stack Tab5

`tab5/RetroClockTab5_100_Deep_105/` を Arduino IDE で開きます。NTP で時刻を合わせる場合は、`.ino` 冒頭の `WIFI_SSID` と `WIFI_PASS` に自分の Wi-Fi 情報を入れてください。未設定のままなら内蔵 RTC で起動します。

> 自分の SSID とパスワードを入れたファイルは、コミットしないよう注意してください。

## クレジット

HG3BJ Lab.
