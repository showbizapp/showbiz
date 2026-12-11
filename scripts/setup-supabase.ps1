# Supabase Setup Script (PowerShell)
# Run this script to set up the Supabase database

Write-Host "Setting up Supabase for ShowBiz..."

# Check if supabase CLI is installed
if (-not (Get-Command supabase -ErrorAction SilentlyContinue)) {
    Write-Host "Installing supabase CLI..."
    npm install -g supabase
}

# Get project ref from .env.local
$envContent = Get-Content -Path ".env.local" -ErrorAction SilentlyContinue
if ($envContent -match "NEXT_PUBLIC_SUPABASE_URL=https://([^.]+)\.supabase\.co") {
    $projectRef = $matches[1]
    Write-Host "Project Ref: $projectRef"

    # Apply migrations
    Write-Host "Applying database migrations..."
    supabase db push --project-ref $projectRef

    if ($LASTEXITCODE -ne 0) {
        Write-Host "Alternative: Run SQL file in Supabase dashboard"
        Write-Host "File: supabase/migrations/00000000000001_initial_schema.sql"
    }
} else {
    Write-Host "ERROR: Could not find NEXT_PUBLIC_SUPABASE_URL in .env.local"
    Write-Host "Please set your Supabase credentials first"
}

Write-Host "Setup complete!"