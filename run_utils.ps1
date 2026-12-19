# Run all TypeScript files in the current directory
Write-Host "Scanning for .ts files..." -ForegroundColor Cyan

# Get all .ts files in the current directory
$tsFiles = Get-ChildItem -Filter *.ts | Select-Object -ExpandProperty Name

if ($tsFiles.Count -eq 0) {
    Write-Host "No .ts files found in the current directory." -ForegroundColor Yellow
} else {
    foreach ($file in $tsFiles) {
        Write-Host "--------------------------------------------------" -ForegroundColor White
        Write-Host "Executing: $file" -ForegroundColor Green
        Write-Host "--------------------------------------------------" -ForegroundColor White
        
        # Execute using npx ts-node
        npx tsx $file 
        
        Write-Host "Finished executing: $file" -ForegroundColor Cyan
    }
}

Write-Host "--------------------------------------------------" -ForegroundColor Cyan
Write-Host "All tasks completed." -ForegroundColor Green
