# SonaRelay

<p align="center"><img src="assets/logo.svg" alt="SonaRelay" width="240"></p>

[Русский](#русский) · [English](#english)

## Русский

SonaRelay показывает текущую композицию Windows в компактном окне поверх других приложений и передаёт звук на сетевой ресивер. GSMTC предоставляет исполнителя, название и обложку. WASAPI Process Loopback захватывает PCM из дерева процессов исходного приложения.

### Запуск

Нужны Windows 11 x64, Node.js 24 и npm. Из папки проекта в PowerShell выполните:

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

On Windows 11 x64, install Node.js 24 and npm, then run `npm.cmd ci` and `npm.cmd start` in PowerShell from the project directory. Start music in an external browser or another Windows app that publishes a media session. Select a network interface and a receiver on your LAN to stream to DLNA, BluOS, Google Cast, AirPlay 2 or Squeezelite. Control the track in the source app and the output volume in SonaRelay.

Download the installer from the **sonarelay-windows-x64** artifact of a successful **Windows build** run in GitHub Actions. See [RELEASE.md](RELEASE.md) for build and release commands.

Capture requires an identifiable source process tree and includes audio from other playing tabs in the same browser. Local playback continues. **This computer** controls Windows master volume.

## Разработка / Development

```powershell
npm.cmd run check
npm.cmd test
npm.cmd run build
```

[Релизы и обновления / Releases and updates](RELEASE.md) · [История версий / Changelog](CHANGELOG.md) · [Лицензия / License](LICENSE)
