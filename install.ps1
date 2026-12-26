# Local copy only. No downloads, elevated permissions, profile changes or Photoshop launch.
[CmdletBinding()]
param(
    [ValidateSet('Portable','Codex','Custom')][string]$Target = 'Portable',
    [string]$SkillsDir,
    [switch]$CheckOnly
)
$ErrorActionPreference = 'Stop'
if ($env:OS -ne 'Windows_NT') { throw 'Windows is required.' }
if ($Target -ne 'Custom' -and $SkillsDir) { throw 'Use -Target Custom with -SkillsDir.' }
switch ($Target) {
    'Codex'    { $base = Join-Path $HOME '.agents\skills' }
    'Portable' { $base = Join-Path $env:LOCALAPPDATA 'PhotoshopLocal\skills' }
    'Custom'   { $base = $SkillsDir }
}
if (-not $base -or $base -notmatch '^[a-zA-Z]:[\\/]') { throw 'Expected a local absolute skills directory.' }
$base = [IO.Path]::GetFullPath($base)
$dst = Join-Path $base 'photoshop-local'
$src = Join-Path $PSScriptRoot 'photoshop-local'
$files = @(
    'SKILL.md',
    'scripts\run.ps1',
    'scripts\smoke.jsx',
    'scripts\template.jsx',
    'examples\01-erase-rect-watermark.jsx',
    'examples\02-erase-letters-keep-line.jsx'
)
foreach ($file in $files) {
    $path = Join-Path $src $file
    if (-not (Test-Path -LiteralPath $path -PathType Leaf)) { throw "Missing source: $file" }
}
function Test-IdenticalSkill([string]$Folder) {
    foreach ($file in $files) {
        $copy = Join-Path $Folder $file
        if (-not (Test-Path -LiteralPath $copy -PathType Leaf)) { return $false }
        if ((Get-FileHash -LiteralPath $copy).Hash -ne (Get-FileHash -LiteralPath (Join-Path $src $file)).Hash) { return $false }
    }
    return $true
}
Write-Output "Destination: $dst"
if ([type]::GetTypeFromProgID('Photoshop.Application')) {
    Write-Output 'Photoshop COM registered (execution not tested).'
} else {
    Write-Warning 'Photoshop COM not detected. Installation is possible, but local editing requires Photoshop COM.'
}
if (Test-Path -LiteralPath $dst) {
    if (-not (Test-IdenticalSkill $dst)) { throw 'Different installation exists. Back it up or choose another directory. No files changed.' }
    Write-Output 'ALREADY INSTALLED (matching files)'
} elseif ($CheckOnly) {
    Write-Output 'CHECK OK (nothing installed)'
    return
} else {
    $stage = Join-Path $base ('.ps-local-' + [guid]::NewGuid().ToString('N'))
    try {
        foreach ($file in $files) {
            $output = Join-Path $stage $file
            [void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($output))
            [IO.File]::Copy((Join-Path $src $file), $output, $false)
        }
        if (-not (Test-IdenticalSkill $stage)) { throw 'Copy verification failed.' }
        [IO.Directory]::Move($stage, $dst)
    } finally {
        if ((Test-Path -LiteralPath $stage) -and ([IO.Path]::GetDirectoryName($stage) -eq $base.TrimEnd('\')) -and ([IO.Path]::GetFileName($stage) -match '^\.ps-local-[0-9a-f]{32}$')) {
            Remove-Item -LiteralPath $stage -Recurse -Force
        }
    }
    Write-Output 'INSTALLED (6 files verified)'
}
Write-Output ('Skill: ' + (Join-Path $dst 'SKILL.md'))
