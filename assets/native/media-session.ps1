$mediaExecutables = @{}
$sourceNames = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'media-sources.json') -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($property in $sourceNames.PSObject.Properties) { $mediaExecutables[$property.Name] = $property.Value }

function Get-MediaExecutable([string]$SourceId) {
    if ($mediaExecutables.ContainsKey($SourceId)) { return $mediaExecutables[$SourceId] }
    if ($SourceId -match '^[\p{L}\p{N}_. -]+\.exe$') { return $SourceId }
    return $null
}

function Select-MediaSession($Candidates, [string]$CurrentSource, $RunningNames) {
    $selected = $null
    $playing = $false
    foreach ($candidate in $Candidates) {
        $source = [string]$candidate.Session.SourceAppUserModelId
        $executable = Get-MediaExecutable $source
        # Windows may retain a Playing session after its application exits.
        if ($executable -and $RunningNames -notcontains [IO.Path]::GetFileNameWithoutExtension($executable)) { continue }
        $isPlaying = [string]$candidate.Playback.PlaybackStatus -eq 'Playing'
        if ($null -eq $selected -or ($isPlaying -and !$playing) -or
            ($isPlaying -eq $playing -and $source -eq $CurrentSource)) {
            $selected = $candidate
            $playing = $isPlaying
        }
    }
    return $selected
}
