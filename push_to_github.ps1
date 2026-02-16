$GitPath = "C:\MinGit\cmd\git.exe"
if (-not (Test-Path $GitPath)) {
    Write-Host "Git not found at C:\MinGit. Checking PATH..." -ForegroundColor Yellow
    if (Get-Command git -ErrorAction SilentlyContinue) {
        $GitCmd = "git"
    } else {
        Write-Host "Error: Git is not installed. Please install Git first." -ForegroundColor Red
        exit
    }
} else {
    $GitCmd = $GitPath
}

Write-Host "=== Sol-ui-Nun GitHub Deployment Helper ===" -ForegroundColor Green
Write-Host "Ensure you have created the repository 'sol-ui-nun' on GitHub first!" -ForegroundColor Yellow
$username = Read-Host "Enter your GitHub username"

if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host "Username cannot be empty." -ForegroundColor Red
    exit
}

$repoUrl = "https://github.com/$username/sol-ui-nun.git"
Write-Host "Target Repository: $repoUrl" -ForegroundColor Cyan

# Configure remote
& $GitCmd remote remove origin 2>$null
& $GitCmd remote add origin $repoUrl

# Push
Write-Host "Pushing code to GitHub..." -ForegroundColor Yellow
& $GitCmd branch -M main
& $GitCmd push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "Next Step: Go to https://vercel.com/new and import 'sol-ui-nun'."
} else {
    Write-Host "`n❌ Push failed. Please run 'git push -u origin main' manually to see full errors." -ForegroundColor Red
}

Read-Host "Press Enter to exit..."
