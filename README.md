# SonaRelay

<p align="center"><img src="assets/logo.svg" alt="SonaRelay" width="240"></p>

**Слушайте звук с Windows на любимой акустике.** SonaRelay передаёт музыку из браузера и других приложений на сетевые колонки и ресиверы. Выберите, где будет играть звук, настройте громкость и следите за текущим треком в компактном окне.

Поддерживаются DLNA, BluOS, Google Cast, AirPlay 2 и Squeezelite (SlimProto).

[Русский](#русский) · [English](#english)

**[Скачать последнюю стабильную версию / Download the latest stable release](https://github.com/sonarelay/sonarelay/releases/latest)**

## Русский

SonaRelay показывает текущую композицию Windows в компактном окне поверх других приложений и передаёт звук на сетевой ресивер. GSMTC предоставляет исполнителя, название и обложку. WASAPI Process Loopback захватывает PCM из дерева процессов исходного приложения.

<video src="assets/SonaRelay-DA-Stereo-RU.mp4" controls preload="metadata"></video>

[Открыть демонстрацию SonaRelay на русском (MP4)](assets/SonaRelay-DA-Stereo-RU.mp4)

### Запуск

Для сетевой трансляции рекомендуется Windows 11 x64. На обновлённой Windows 10 22H2 x64 захват звука приложений тоже может работать. Трансляция через SonaRelay на этой версии Windows пока не проверена.

Для запуска из исходников нужны Node.js 24 и npm. Из папки проекта в PowerShell выполните:

```powershell
npm.cmd ci
npm.cmd start
```

1. Включите музыку во внешнем Chrome, Edge, Firefox или другом Windows-приложении, которое публикует медиасеанс.
2. Для сетевой трансляции выберите интерфейс и ресивер в одной локальной сети. Поддерживаются DLNA, BluOS, Google Cast, AirPlay 2 и Squeezelite.
3. Управляйте треками в исходном приложении. В SonaRelay можно выбрать выход и отрегулировать его громкость.

SonaRelay выбирает воспроизводящий сеанс GSMTC с приоритетом для текущего сеанса Windows. Для трансляции программа должна однозначно определить дерево процессов источника. Захват включает звук одновременно играющих вкладок этого браузера. Локальное воспроизведение продолжается. Выход «Этот компьютер» управляет общей громкостью Windows.

### Как передаётся звук

WASAPI захватывает звук приложения в стерео PCM 44,1 кГц / 16 бит. Дальнейшая обработка зависит от выхода.

| Выход | Обработка и передача |
| --- | --- |
| DLNA | FFmpeg кодирует звук в FLAC. Если приёмник сообщает о поддержке MP3 без FLAC, используется MP3. Приёмник читает поток по HTTP. |
| BluOS | FFmpeg кодирует звук в FLAC, приёмник читает поток по HTTP. |
| Google Cast | FFmpeg кодирует звук в MP3, приёмник читает поток по HTTP. |
| Squeezelite | FFmpeg кодирует звук в FLAC. Команда SlimProto запускает чтение потока по HTTP. |
| AirPlay 2 | PCM 44,1 кГц поступает прямо в очередь. FFmpeg нужен для преобразования входа с другой частотой. Звук упаковывается в ALAC и отправляется по RTP/UDP. |

## English

**Play audio from Windows on your favorite speakers.** SonaRelay streams music from your browser and other apps to network speakers and receivers. Choose where to listen, adjust the volume, and see what’s playing in a compact window.

Supported outputs include DLNA, BluOS, Google Cast, AirPlay 2, and Squeezelite (SlimProto).

SonaRelay is a compact, always-on-top Windows media panel. It displays the artist, track and artwork from GSMTC and relays PCM from the source process tree using WASAPI Process Loopback.

<video src="assets/SonaRelay-DA-Stereo-EN.mp4" controls preload="metadata"></video>

[Open the SonaRelay demo in English (MP4)](assets/SonaRelay-DA-Stereo-EN.mp4)

Windows 11 x64 is recommended for network streaming. Per-app audio capture may also work on an updated Windows 10 22H2 x64 installation. SonaRelay streaming on that Windows version has yet to be tested.

To run from source, install Node.js 24 and npm, then run `npm.cmd ci` and `npm.cmd start` in PowerShell from the project directory. Start music in an external browser or another Windows app that publishes a media session. Select a network interface and a receiver on your LAN to stream to DLNA, BluOS, Google Cast, AirPlay 2 or Squeezelite. Control the track in the source app and the output volume in SonaRelay.

Download the Windows x64 installer from [GitHub Releases](https://github.com/sonarelay/sonarelay/releases/latest). See [RELEASE.md](RELEASE.md) for build and release commands.

Capture requires an identifiable source process tree and includes audio from other playing tabs in the same browser. Local playback continues. **This computer** controls Windows master volume.

### Audio streaming

WASAPI captures the app's audio as 44.1 kHz, 16-bit stereo PCM. Each output handles it as follows.

| Output | Processing and transport |
| --- | --- |
| DLNA | FFmpeg encodes FLAC by default. It uses MP3 if the receiver advertises MP3 support without FLAC. The receiver reads the stream over HTTP. |
| BluOS | FFmpeg encodes FLAC and the receiver reads the stream over HTTP. |
| Google Cast | FFmpeg encodes MP3 and the receiver reads the stream over HTTP. |
| Squeezelite | FFmpeg encodes FLAC. A SlimProto command tells the player to read the stream over HTTP. |
| AirPlay 2 | 44.1 kHz PCM goes straight into the queue. FFmpeg resamples inputs at other rates. The output packages audio as ALAC and sends it over RTP/UDP. |

## Разработка / Development

```powershell
npm.cmd run check
npm.cmd test
npm.cmd run build
```

[Релизы и обновления / Releases and updates](RELEASE.md) · [История версий / Changelog](CHANGELOG.md) · [Лицензия / License](LICENSE)

## Проверенные устройства / Tested devices

✅ — работает, проверено с SonaRelay. <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> — протокол не поддерживается устройством.

✅ — tested and working with SonaRelay. <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> — protocol not supported by the device.

### Network speakers / Сетевые колонки

| Устройство / Device | DLNA | BluOS | Google Cast | AirPlay 2 | Squeezelite |
| --- | :---: | :---: | :---: | :---: | :---: |
| [Bluesound PULSE FLEX 2i](https://www.bluesound.com/products/pulse-flex-2i) | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | ✅ | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | ✅ | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> |
| [Bluesound PULSE MINI (Gen 1)](https://www.bluesound.com/products/pulse-mini-gen1) | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | ✅ | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> |

### Network DAC / Сетевые ЦАП

| Устройство / Device | DLNA | BluOS | Google Cast | AirPlay 2 | Squeezelite |
| --- | :---: | :---: | :---: | :---: | :---: |
| [PS Audio DirectStream Junior](https://cdn.shopify.com/s/files/1/0672/2283/1394/files/DirectStream-Junior-Rev-A-V5.pdf?v=1668767141) | ✅ | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> |
| [WiiM Pro](https://wiimhome.com/wiimpro/overview) | ✅ | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | ✅ | ✅ | ✅ |

### Другие устройства / Other devices

| Устройство / Device | DLNA | BluOS | Google Cast | AirPlay 2 | Squeezelite |
| --- | :---: | :---: | :---: | :---: | :---: |
| Sony KD-75XD8505 | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | ✅ | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> |
| Sony KDL-50W808C | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | ✅ | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> | <img src="assets/protocol-unsupported.svg" alt="Не поддерживается / Not supported" width="18" height="18"> |
