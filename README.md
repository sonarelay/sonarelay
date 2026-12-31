# SonaRelay

<p align="center"><img src="assets/logo.svg" alt="SonaRelay" width="240"></p>

**Слушайте звук с Windows на любимой акустике.** SonaRelay передаёт музыку из браузера и других приложений на сетевые колонки и ресиверы. Выберите, где будет играть звук, настройте громкость на совместимом приёмнике и следите за текущим треком в компактном окне.

Поддерживаются DLNA, BluOS, Google Cast, AirPlay 2 и Squeezelite (SlimProto).

[Русский](#русский) · [English](#english) · [Проверенные устройства / Tested devices](#проверенные-устройства--tested-devices)

**[Скачать установщик для Windows x64 / Download the Windows x64 installer](https://github.com/sonarelay/sonarelay/releases/latest)**

## Русский

### Быстрый старт

Рекомендуется **Windows 11 x64**. Компьютер и приёмник должны быть в одной локальной сети. На обновлённой Windows 10 22H2 x64 захват звука приложений может работать, сетевую трансляцию на этой версии пока не проверяли.

1. Откройте [последний релиз](https://github.com/sonarelay/sonarelay/releases/latest). В разделе **Assets** скачайте файл вида `SonaRelay-Setup-<версия>-x64.exe`, запустите установщик и откройте SonaRelay.
2. Включите музыку в Chrome, Edge, Firefox или другом приложении Windows, которое передаёт системе сведения о воспроизведении.
3. Выберите сетевое устройство в списке **«Приёмник»**. SonaRelay ищет устройства автоматически. Треки переключайте в исходном приложении.

Звук может продолжать играть на компьютере. В SonaRelay можно менять громкость приёмника, если устройство поддерживает эту команду. Выход **«Этот компьютер»** управляет общей громкостью Windows.

![Окно SonaRelay с выбранным приёмником WiiM Pro-E18E](assets/screenshot-sonarelay.png)

[Не вижу свой приёмник](#если-sonarelay-не-видит-сетевой-приёмник)

### Если SonaRelay не видит сетевой приёмник

1. Включите приёмник и убедитесь, что он и компьютер подключены к одной локальной сети. Гостевая сеть Wi-Fi может изолировать устройства друг от друга.
2. В Windows откройте **Параметры → Сеть и Интернет → свойства текущего подключения**. Для доверенной домашней сети выберите профиль **«Частная сеть»**. [Настройки сети Windows](https://support.microsoft.com/ru-ru/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows)
3. Откройте **Безопасность Windows → Брандмауэр и защита сети → Разрешить работу с приложением через брандмауэр → Изменить параметры**. Отметьте **«Частная»** для SonaRelay. Если приложения нет в списке, нажмите **«Разрешить другое приложение»**, укажите установленный `SonaRelay.exe` и подтвердите изменения. [Разрешение приложения в брандмауэре Windows](https://support.microsoft.com/ru-ru/windows/security/firewall/risks-of-allowing-apps-through-windows-firewall)
4. Дождитесь очередного автоматического поиска или перезапустите SonaRelay и проверьте список **«Приёмник»**.

### Приёмник виден, но звука нет

Убедитесь, что в браузере или плеере идёт воспроизведение, в SonaRelay выбран нужный приёмник, а на приёмнике включён звук. Если устройство отображается с несколькими протоколами, попробуйте выбрать другой.

Если звук не появился, [сообщите о проблеме](https://github.com/sonarelay/sonarelay/issues). Укажите модель приёмника, протокол, версию Windows и SonaRelay, приложение-источник и что происходит после выбора приёмника.

### Как передаётся звук

SonaRelay показывает исполнителя, название и обложку в компактном окне поверх других приложений. Данные о треке поступают через GSMTC. SonaRelay отдаёт приоритет текущему медиасеансу Windows и использует WASAPI Process Loopback для захвата звука из дерева процессов источника. Захват может включать звук нескольких одновременно играющих вкладок одного браузера.

WASAPI захватывает звук приложения в стерео PCM 44,1 кГц / 16 бит. Дальнейшая обработка зависит от выхода.

| Выход | Обработка и передача |
| --- | --- |
| DLNA | FFmpeg кодирует звук в FLAC. Если приёмник сообщает о поддержке MP3 без FLAC, используется MP3. Приёмник читает поток по HTTP. |
| BluOS | FFmpeg кодирует звук в FLAC, приёмник читает поток по HTTP. |
| Google Cast | FFmpeg кодирует звук в MP3, приёмник читает поток по HTTP. |
| Squeezelite | FFmpeg кодирует звук в FLAC. Команда SlimProto запускает чтение потока по HTTP. |
| AirPlay 2 | PCM 44,1 кГц поступает прямо в очередь. FFmpeg нужен для преобразования входа с другой частотой. Звук упаковывается в ALAC и отправляется по RTP/UDP. |

## English

SonaRelay streams audio from Windows browsers and other apps to network speakers and receivers over DLNA, BluOS, Google Cast, AirPlay 2, or Squeezelite (SlimProto).

### Quick start

**Windows 11 x64** is recommended. Connect your PC and receiver to the same local network. App audio capture may work on an updated Windows 10 22H2 x64 installation. Network streaming is untested on that version.

1. Open the [latest release](https://github.com/sonarelay/sonarelay/releases/latest). Under **Assets**, download the file named like `SonaRelay-Setup-<version>-x64.exe`, run the installer, and open SonaRelay.
2. Start playing music in Chrome, Edge, Firefox, or another Windows app that reports playback to Windows.
3. Select a network device from the **Receiver** list. SonaRelay discovers devices automatically. Use the source app to change tracks.

Audio can continue playing on your PC. You can adjust the receiver volume in SonaRelay if the device supports volume control. **This computer** controls the Windows master volume.

![SonaRelay window with the WiiM Pro-E18E receiver selected](assets/screenshot-sonarelay.png)

[Receiver missing from the list](#if-sonarelay-cannot-find-a-network-receiver)

### If SonaRelay cannot find a network receiver

1. Turn on the receiver and make sure it is on the same local network as your computer. Guest Wi-Fi can isolate devices from each other.
2. In Windows, open **Settings → Network & internet → Properties** for your current connection. For a trusted home network, select the **Private network** profile. [Windows network settings](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows)
3. Open **Windows Security → Firewall & network protection → Allow an app through firewall → Change settings**. Check **Private** for SonaRelay. If it is missing from the list, select **Allow another app**, choose the installed `SonaRelay.exe`, and save your changes. [Allowing an app through Windows Firewall](https://support.microsoft.com/en-us/windows/security/firewall/risks-of-allowing-apps-through-windows-firewall)
4. Wait for the next automatic scan or restart SonaRelay, then check the **Receiver** list.

### The receiver appears, but there is no sound

Check that audio is playing in the source app, the intended receiver is selected in SonaRelay, and the receiver is unmuted. If SonaRelay lists the same device under multiple protocols, try another one.

If there is still no sound, [report the issue](https://github.com/sonarelay/sonarelay/issues). Include the receiver model, protocol, Windows and SonaRelay versions, source app, and what happens after you select the receiver.

### Audio streaming

SonaRelay shows the artist, track, and artwork in a compact always-on-top window using GSMTC. It prioritizes the current Windows media session and uses WASAPI Process Loopback to capture audio from the source process tree. Capture can include audio from multiple tabs playing in the same browser.

WASAPI captures the app's audio as 44.1 kHz, 16-bit stereo PCM. Each output handles it as follows.

| Output | Processing and transport |
| --- | --- |
| DLNA | FFmpeg encodes FLAC by default. It uses MP3 if the receiver advertises MP3 support without FLAC. The receiver reads the stream over HTTP. |
| BluOS | FFmpeg encodes FLAC and the receiver reads the stream over HTTP. |
| Google Cast | FFmpeg encodes MP3 and the receiver reads the stream over HTTP. |
| Squeezelite | FFmpeg encodes FLAC. A SlimProto command tells the player to read the stream over HTTP. |
| AirPlay 2 | 44.1 kHz PCM goes straight into the queue. FFmpeg resamples inputs at other rates. The output packages audio as ALAC and sends it over RTP/UDP. |

## Разработка / Development

Для запуска из исходников установите Node.js 24 и npm, затем выполните команды из папки проекта в PowerShell.

To run from source, install Node.js 24 and npm, then run these commands in PowerShell from the project directory.

```powershell
npm.cmd ci
npm.cmd start
```

```powershell
npm.cmd run check
npm.cmd test
npm.cmd run build
```

[Релизы и обновления / Releases and updates](RELEASE.md) · [История версий / Changelog](CHANGELOG.md) · [Лицензия / License](LICENSE)

## Проверенные устройства / Tested devices

В таблице перечислены модели, которые уже проверяли с SonaRelay.

The table lists models already tested with SonaRelay.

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
