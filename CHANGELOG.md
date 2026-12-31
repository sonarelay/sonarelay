# Changelog

Versions follow Semantic Versioning. Stable releases use `x.y.z`; beta releases use `x.y.z-beta.N`.

## [0.0.7] - 2026-12-31

**Русский**

- Сохраняем соединение с приёмником до четырёх секунд, когда тот же источник сообщает о паузе. Это помогает избежать повторного подключения при открытии второй вкладки Яндекс Музыки.
- Обновили инструкции по установке и подключению приёмника в README и заменили видеодемонстрации скриншотом SonaRelay.

**English**

- Keep the receiver connected for up to four seconds when the same source reports a pause. This avoids reconnecting when opening a second Yandex Music tab briefly interrupts the playback status.
- Updated the README setup and receiver troubleshooting instructions and replaced the demo videos with a SonaRelay screenshot.

## [0.0.6] - 2026-12-31

**Русский**

- Приложение запускается на русском, если это основной язык Windows, и на английском во всех остальных случаях. Ручной выбор языка убран.
- Из карточки текущего трека убраны длительность и тип воспроизведения.
- Если данные о треке недоступны, приложение обычным текстом предлагает открыть сайт стриминга и включить музыку.

**English**

- Use Russian when it is the primary Windows language and English otherwise. Remove the manual language setting.
- Hide duration and playback type in the current track card.
- Show a neutral prompt to open a streaming site and start playback when media metadata is unavailable.

## [0.0.6-beta.1] - 2026-12-31

**Русский**

- Приложение запускается на русском, если это основной язык Windows, и на английском во всех остальных случаях. Ручной выбор языка убран.
- Из карточки текущего трека убраны длительность и тип воспроизведения.
- Если данные о треке недоступны, приложение обычным текстом предлагает открыть сайт стриминга и включить музыку.

**English**

- Use Russian when it is the primary Windows language and English otherwise. Remove the manual language setting.
- Hide duration and playback type in the current track card.
- Show a neutral prompt to open a streaming site and start playback when media metadata is unavailable.

## [0.0.5] - 2026-12-30

- Resolve the Yandex Music desktop media session to its Unicode executable name for process audio capture.
- Prefer the current Windows media source by ID and ignore retained sessions from exited known applications.
- Clear stale metadata and restart an unresponsive media monitor; stop the old relay when its source pauses or disappears.
- Document automatic receiver discovery and Windows private-network and firewall setup in Russian and English.

## [0.0.4] - 2026-12-29

- Hide the volume slider when receiver volume control is unavailable and show where to adjust the volume.
- Start streaming when a network receiver cannot confirm its volume. Retry DLNA volume readback when the receiver still reports the previous level.
- Show a specific message when a DLNA volume request fails and record the error in the playback log.
- Replace the README screenshots with Russian and English demo videos.

## [0.0.4-beta.2] - 2026-12-28

- Start streaming when a network receiver cannot confirm its volume, and let listeners adjust the volume on the receiver.
- Retry DLNA volume readback when a receiver still reports its previous level after a successful volume change.

## [0.0.4-beta.1] - 2026-12-28

- Replace the README screenshots with Russian and English demo videos.

## [0.0.3] - 2026-12-27

- Send 44.1 kHz PCM directly to the AirPlay 2 queue, avoiding the FFmpeg process for standard Windows audio capture.
- Explain what SonaRelay does and list the supported network outputs at the start of each README language section.
- Document audio formats and transports for each supported network output.

## [0.0.3-beta.1] - 2026-12-27

- Send 44.1 kHz PCM directly to the AirPlay 2 queue, avoiding the FFmpeg process for standard Windows audio capture.
- Document audio formats and transports for each supported network output in the Russian and English README sections.

## [0.0.2] - 2026-12-26

- Introduce the new SonaRelay logo across the interface, application icons, installer and documentation.
- Clip the logo background to its rounded outline in the application window.
- Document tested receivers and supported network protocols, grouped by device type, with product links and support indicators.
- Add a permanent link to the latest stable release at the top of the README.

## [0.0.2-beta.3] - 2026-12-26

- Mark unsupported device protocols with a gray circled minus in the README compatibility tables.
- Update the Russian and English compatibility legends.

## [0.0.2-beta.2] - 2026-12-26

- Document tested receivers and network protocols in a compatibility table grouped by device type.
- Add product and manual links for Bluesound PULSE MINI, PULSE FLEX 2i, WiiM Pro and PS Audio DirectStream Junior.

## [0.0.2-beta.1] - 2026-12-26

- Replace the SonaRelay logo throughout the interface, application icons, installer and documentation.
- Clip the logo background to its rounded outline in the application window.

## [0.0.1] - 2026-12-25

- First stable release of SonaRelay as a standalone Windows network audio relay.
- Stream Windows application audio to DLNA, BluOS, Google Cast, AirPlay 2 and Squeezelite receivers.
- Publish the Windows x64 installer and stable automatic update metadata through GitHub Releases.

## [0.0.1-beta.1]

- First beta of SonaRelay as a standalone Windows network audio relay.
- Capture audio from Windows media apps and stream it to DLNA, BluOS, Google Cast, AirPlay 2 and Squeezelite receivers.
