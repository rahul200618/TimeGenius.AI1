Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
npm install

Write-Host "`nInstalling server dependencies..." -ForegroundColor Cyan
Set-Location -Path ".\server"
npm install

Write-Host "`nStarting backend server..." -ForegroundColor Cyan
$backendJob = Start-Job -ScriptBlock {
    Set-Location -Path $using:PWD
    npm run dev
}

Write-Host "`nStarting frontend development server..." -ForegroundColor Cyan
Set-Location -Path ".."
$frontendJob = Start-Job -ScriptBlock {
    Set-Location -Path $using:PWD
    npm run dev
}

Write-Host "`nWaiting for servers to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host "`nShowing backend logs:" -ForegroundColor Green
Receive-Job -Job $backendJob

Write-Host "`nShowing frontend logs:" -ForegroundColor Green
Receive-Job -Job $frontendJob

Write-Host "`nServers are running! Press Ctrl+C to stop all servers." -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:7890" -ForegroundColor White
Write-Host "Backend: http://localhost:5000" -ForegroundColor White

try {
    while ($true) {
        Receive-Job -Job $backendJob
        Receive-Job -Job $frontendJob
        Start-Sleep -Seconds 1
    }
} finally {
    Stop-Job -Job $backendJob, $frontendJob
    Remove-Job -Job $backendJob, $frontendJob
}

# .\start-dev.ps1
# Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypassq
