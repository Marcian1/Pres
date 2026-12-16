param([ValidateSet('mxcli','maia','both')][string]$App = 'both')

$root = $PSScriptRoot

function Reset-One($name, $mpr, $port) {
    $live = Join-Path $root "app-$name"
    $pristine = Join-Path $root "_pristine\app-$name"
    if (-not (Test-Path $pristine)) { throw "No pristine copy at $pristine" }

    if ($name -eq 'mxcli' -and (Test-Path (Join-Path $live $mpr))) {
        & mxcli run stop -p (Join-Path $live $mpr) 2>$null
    }
    $busy = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($busy) { Write-Warning "Port $port is still in use (pid $($busy.OwningProcess)); stop that app first."; return }

    if (Test-Path $live) { Remove-Item $live -Recurse -Force }
    Copy-Item $pristine $live -Recurse
    Write-Host "Reset app-$name (its built-in database goes with the folder)."
}

if ($App -in 'mxcli','both') { Reset-One 'mxcli' 'DemoMxcli.mpr' 8087 }
if ($App -in 'maia','both')  { Reset-One 'maia'  'DemoMaia.mpr'  8088 }
