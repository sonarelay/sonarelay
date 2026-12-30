$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
. (Join-Path $PSScriptRoot '../assets/native/media-session.ps1')
function Candidate([string]$Source, [string]$Status) {
    @{ Session = @{ SourceAppUserModelId = $Source }; Playback = @{ PlaybackStatus = $Status } }
}
$desktop = Candidate 'ru.yandex.desktop.music' 'Playing'
$browser = Candidate 'Chrome' 'Playing'
$paused = Candidate 'Chrome' 'Paused'
@{
    yandexExecutable = Get-MediaExecutable 'ru.yandex.desktop.music'
    unicodeExecutable = Get-MediaExecutable (Get-MediaExecutable 'ru.yandex.desktop.music')
    invalidExecutable = Get-MediaExecutable '../player.exe'
    unknownExecutable = Get-MediaExecutable 'unknown.app'
    currentWins = (Select-MediaSession @($browser, $desktop) 'Chrome' @('chrome', [IO.Path]::GetFileNameWithoutExtension((Get-MediaExecutable 'ru.yandex.desktop.music')))).Session.SourceAppUserModelId
    deadSourceSkipped = (Select-MediaSession @($desktop, $browser) 'ru.yandex.desktop.music' @('chrome')).Session.SourceAppUserModelId
    noLiveSource = Select-MediaSession @($desktop) 'ru.yandex.desktop.music' @('chrome')
    playingWins = (Select-MediaSession @($desktop, $paused) 'Chrome' @('chrome', [IO.Path]::GetFileNameWithoutExtension((Get-MediaExecutable 'ru.yandex.desktop.music')))).Session.SourceAppUserModelId
} | ConvertTo-Json -Compress
