# Quick Provision Script - ShowBiz
# Run after completing the web deployment

# Project: wcmirswmbpaansusqcdo
# URL: https://wcmirswmbpaansusqcdo.supabase.co

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " ShowBiz - Quick Provision Script" -ForegroundColor Cyan
Write-Host " Project: wcmirswmbpaansusqcdo" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Step 1: Verify .env.local
if (-not (Test-Path ".env.local")) {
    Write-Host "ERROR: .env.local not found!" -ForegroundColor Red
    Write-Host "Please create it with Supabase credentials" -ForegroundColor Yellow
    exit 1
}

$envContent = Get-Content ".env.local"
if (-not ($envContent -match "NEXT_PUBLIC_SUPABASE_URL")) {
    Write-Host "ERROR: .env.local is missing credentials!" -ForegroundColor Red
    exit 1
}

Write-Host "[✓] .env.local found" -ForegroundColor Green

# Step 2: Check if supabase CLI is available
$supabaseAvailable = $false
try {
    $null = Get-Command supabase -ErrorAction Stop
    $supabaseAvailable = $true
    Write-Host "[✓] Supabase CLI found" -ForegroundColor Green
} catch {
    Write-Host "[!] Supabase CLI not found" -ForegroundColor Yellow
    Write-Host "    Alternative: Use SQL Editor at:" -ForegroundColor Gray
    Write-Host "    https://wcmirswmbpaansusqcdo.supabase.co" -ForegroundColor Gray
}

# Step 3: Provision database
if ($supabaseAvailable) {
    Write-Host "`n[1/4] Linking to Supabase project..." -ForegroundColor Green
    Write-Host "    Project: wcmirswmbpaansusqcdo" -ForegroundColor Gray

    # Try to link (will prompt if not linked)
    supabase link --project-ref wcmirswmbpaansusqcdo 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[✓] Linked successfully" -ForegroundColor Green
    } else {
        Write-Host "[!] Run manually: supabase link --project-ref wcmirswmbpaansusqcdo" -ForegroundColor Yellow
    }
}

# Step 4: Push schema
Write-Host "`n[2/4] Provisioning database schema..." -ForegroundColor Green
Write-Host "    This will create:" -ForegroundColor Gray
Write-Host "    - Tables: profiles, tenants, artist_dna, plans, etc." -ForegroundColor Gray
Write-Host "    - Indexes for search" -ForegroundColor Gray
Write-Host "    - RLS policies for multi-tenancy" -ForegroundColor Gray

if ($supabaseAvailable) {
    Write-Host "    Run: supabase db push" -ForegroundColor Cyan
    Write-Host "    Or: Execute scripts/EXECUTE_NOW.sql in SQL Editor" -ForegroundColor Cyan
}

# Step 5: Create storage buckets
Write-Host "`n[3/4] Setting up storage buckets..." -ForegroundColor Green
Write-Host "    Buckets needed:" -ForegroundColor Gray
Write-Host "    - artist-avatars (public, 2MB)" -ForegroundColor Gray
Write-Host "    - artist-gallery (private, 10MB)" -ForegroundColor Gray
Write-Host "    - audio-samples (private, 50MB)" -ForegroundColor Gray
Write-Host "    - rider-documents (private, 10MB)" -ForegroundColor Gray

if ($supabaseAvailable) {
    Write-Host "`n    Execute:" -ForegroundColor Cyan
    Write-Host "    supabase storage create artist-avatars --public" -ForegroundColor Gray
    Write-Host "    supabase storage create artist-gallery --public" -ForegroundColor Gray
    Write-Host "    supabase storage create audio-samples --public" -ForegroundColor Gray
    Write-Host "    supabase storage create rider-documents --public" -ForegroundColor Gray
}

# Step 6: Test locally
Write-Host "`n[4/4] Testing locally..." -ForegroundColor Green
Write-Host "    cd app" -ForegroundColor Gray
Write-Host "    npm install" -ForegroundColor Gray
Write-Host "    npm run dev" -ForegroundColor Gray

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host " DONE! Access: http://localhost:3000" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan