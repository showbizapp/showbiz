# Supabase CLI Helpers for ShowBiz Project
# Usage: .\scripts\supabase-helpers.ps1 -Command "push"

param(
    [Parameter(Mandatory=$true)]
    [string]$Command,

    [string]$EnvFile = ".env.local"
)

function Write-Header {
    param([string]$Message)
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host " $Message" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
}

function Test-SupabaseInstalled {
    $null = Get-Command supabase -ErrorAction SilentlyContinue
    if (-not $LASTEXITCODE -eq 0) {
        Write-Host "Supabase CLI não encontrado. Instale em: https://supabase.com/docs/guides/local-development/cli/quickstart" -ForegroundColor Red
        Write-Host "Ou execute: npm install -g supabase" -ForegroundColor Yellow
        exit 1
    }
}

switch ($Command) {
    "link" {
        Write-Header "Linking to Supabase Project"
        Write-Host "Para linkar localmente, execute manualmente:" -ForegroundColor Yellow
        Write-Host "  supabase link --project-ref <seu-project-ref>" -ForegroundColor White
        Write-Host "`nEncontre o project-ref no dashboard do Supabase" -ForegroundColor Gray
    }

    "push" {
        Write-Header "Pushing migrations to Supabase"
        Test-SupabaseInstalled
        Write-Host "Push das migrations..." -ForegroundColor Green
        supabase db push
    }

    "reset" {
        Write-Header "Resetting database"
        Write-SupabaseInstalled
        Write-Host "Isso irá apagar todos os dados e recriar!" -ForegroundColor Red
        Write-Host "Pressione Enter para continuar ou Ctrl+C para cancelar..." -ForegroundColor Yellow
        $null = Read-Host
        supabase db reset
    }

    "status" {
        Write-Header "Checking Local Services Status"
        Test-SupabaseInstalled
        supabase status
    }

    "start" {
        Write-Header "Starting Supabase Local Stack"
        Test-SupabaseInstalled
        supabase start
    }

    "stop" {
        Write-Header "Stopping Supabase Local Stack"
        Test-SupabaseInstalled
        supabase stop
    }

    "db-push-remote" {
        Write-Header "Pushing to Remote Database (SQL Editor)"
        Write-Host "`nPara push para database remoto:" -ForegroundColor Yellow
        Write-Host "1. Abra o dashboard do Supabase (supabase.com)" -ForegroundColor White
        Write-Host "2. Navegue para SQL Editor" -ForegroundColor White
        Write-Host "3. Copie e cole o conteúdo de: supabase/consolidated-schema.sql" -ForegroundColor White
        Write-Host "4. Clique em 'Run'" -ForegroundColor White
    }

    "setup-storage" {
        Write-Header "Configuring Storage Buckets"
        Test-SupabaseInstalled
        Write-Host "Criando buckets de storage..." -ForegroundColor Green
        supabase storage create artist-avatars --public
        supabase storage create artist-gallery --public
        supabase storage create artist-videos --public
    }

    "seed" {
        Write-Header "Seeding Development Database"
        Test-SupabaseInstalled
        supabase db reset --seed
    }

    "deploy-edge" {
        Write-Header "Deploying Edge Functions"
        Test-SupabaseInstalled
        Write-Host "Edge functions a serem implementadas:" -ForegroundColor Yellow
        Write-Host "  - generate-signature" -ForegroundColor White
        Write-Host "  - upload-media" -ForegroundColor White
        Write-Host "`nUse: supabase functions deploy <nome>" -ForegroundColor Gray
    }

    "help" {
        Write-Header "ShowBiz Supabase CLI Helpers"
        Write-Host "`nComandos disponíveis:" -ForegroundColor White
        Write-Host "  link          - Link local project to Supabase cloud" -ForegroundColor Gray
        Write-Host "  push          - Push migrations to local database" -ForegroundColor Gray
        Write-Host "  reset         - Reset local database (apaga tudo!)" -ForegroundColor Gray
        Write-Host "  status        - Check local services status" -ForegroundColor Gray
        Write-Host "  start         - Start local Supabase stack" -ForegroundColor Gray
        Write-Host "  stop          - Stop local Supabase stack" -ForegroundColor Gray
        Write-Host "  db-push-remote - Instructions for remote SQL push" -ForegroundColor Gray
        Write-Host "  setup-storage - Create storage buckets" -ForegroundColor Gray
        Write-Host "  seed          - Seed development database" -ForegroundColor Gray
        Write-Host "  deploy-edge   - Edge functions deployment guide" -ForegroundColor Gray
    }

    default {
        Write-Header "Unknown Command: $Command"
        Write-Host "Use -Command help para ver os comandos disponíveis" -ForegroundColor Yellow
    }
}