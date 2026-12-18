Get-Process cecil-desktop -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep 3
Set-Content -Path "$env:APPDATA\cecil-desktop\window-state-main.json" -Value '{"width":1280,"height":797,"x":40,"y":40,"displayBounds":{"x":0,"y":0,"width":2752,"height":1152},"isMaximized":false,"isFullScreen":false}'
Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
# installer (NSIS) or Microsoft Store (MSIX) version
$exe = "$env:LOCALAPPDATA\Programs\cecil-desktop\cecil-desktop.exe"
if (-not (Test-Path $exe)) {
  $package = Get-AppxPackage ApertureLab.CecilDesktop
  if (-not $package) { throw 'Cecil Desktop is not installed' }
  $exe = Join-Path $package.InstallLocation 'app\cecil-desktop.exe'
}
Start-Process -FilePath $exe -ArgumentList '--remote-debugging-port=9333' | Out-Null
Start-Sleep 30
