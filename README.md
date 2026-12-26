# SonaRelay

<p align="center"><img src="assets/logo.svg" alt="SonaRelay" width="240"></p>

[Русский](#русский) · [English](#english)

**[Скачать последнюю стабильную версию / Download the latest stable release](https://github.com/sonarelay/sonarelay/releases/latest)**

## Русский

SonaRelay показывает текущую композицию Windows в компактном окне поверх других приложений и передаёт звук на сетевой ресивер. GSMTC предоставляет исполнителя, название и обложку. WASAPI Process Loopback захватывает PCM из дерева процессов исходного приложения.

![SonaRelay: список проверенных сетевых приёмников](assets/screenshot-receivers.png)

На снимке представлены сетевые приёмники, проверенные в работе с SonaRelay.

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

## English

SonaRelay is a compact, always-on-top Windows media panel. It displays the artist, track and artwork from GSMTC and relays PCM from the source process tree using WASAPI Process Loopback.

![SonaRelay: tested network receivers](assets/screenshot-receivers.png)

The screenshot shows network receivers tested with SonaRelay.

Windows 11 x64 is recommended for network streaming. Per-app audio capture may also work on an updated Windows 10 22H2 x64 installation. SonaRelay streaming on that Windows version has yet to be tested.

To run from source, install Node.js 24 and npm, then run `npm.cmd ci` and `npm.cmd start` in PowerShell from the project directory. Start music in an external browser or another Windows app that publishes a media session. Select a network interface and a receiver on your LAN to stream to DLNA, BluOS, Google Cast, AirPlay 2 or Squeezelite. Control the track in the source app and the output volume in SonaRelay.

Download the Windows x64 installer from [GitHub Releases](https://github.com/sonarelay/sonarelay/releases/latest). See [RELEASE.md](RELEASE.md) for build and release commands.

Capture requires an identifiable source process tree and includes audio from other playing tabs in the same browser. Local playback continues. **This computer** controls Windows master volume.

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
