[CmdletBinding()]
param([string]$Jsx)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
$psApp = $null
try {
    if ($Jsx) {
        $file = Get-Item -LiteralPath $Jsx -ErrorAction Stop
        if ($file.PSIsContainer -or $file.Extension -ne '.jsx' -or $file.FullName.StartsWith('\\')) {
            throw 'Expected a local JSX file'
        }
    }
    $psApp = New-Object -ComObject Photoshop.Application
    Write-Output ("Photoshop " + $psApp.Version)
    if ($Jsx) {
        $result = $psApp.DoJavaScriptFile($file.FullName)
        Write-Output $result
    }
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 1
} finally {
    if ($null -ne $psApp) {
        [void][Runtime.InteropServices.Marshal]::ReleaseComObject($psApp)
    }
}
