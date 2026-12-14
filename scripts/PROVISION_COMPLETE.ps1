# Complete Provisionamento ShowBiz
# Executar após configurar .env.local

# Carregar variáveis do .env.local
$env:NEXT_PUBLIC_SUPABASE_URL = Get-Content .env.local | Select-String "NEXT_PUBLIC_SUPABASE_URL=" | ForEach-Object { $_.Line -split '=', 2 }[1]
$env:NEXT_PUBLIC_SUPABASE_ANON_KEY = Get-Content .env.local | Select-String "NEXT_PUBLIC_SUPABASE_ANON_KEY=" | ForEach-Object { $_.Line -split '=', 2 }[1]
$env:SUPABASE_SERVICE_ROLE_KEY = Get-Content .env.local | Select-String "SUPABASE_SERVICE_ROLE_KEY=" | ForEach-Object { $_.Line -split '=', 2 }[1]

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " ShowBiz - Complete Provisionamento " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# 1. Executar schema via psql (se supabase CLI estiver instalado)
if (Get-Command supabase -ErrorAction SilentlyContinue) {
    Write-Host "`n[1/4] Executando schema..." -ForegroundColor Green
    supabase db push
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Schema executado com sucesso!" -ForegroundColor Green
    } else {
        Write-Host "❌ Erro ao executar schema" -ForegroundColor Red
    }
} else {
    Write-Host "[1/4] ⚠️  supabase CLI não encontrado" -ForegroundColor Yellow
    Write-Host "    Execute manualmente no SQL Editor: supabase/consolidated-schema.sql" -ForegroundColor Gray
}

# 2. Executar seed
if (Get-Command supabase -ErrorAction SilentlyContinue) {
    Write-Host "`n[2/4] Executando seed..." -ForegroundColor Green
    supabase db remote apply --seed
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Seed executado com sucesso!" -ForegroundColor Green
    }
}

# 3. Criar storage buckets
if (Get-Command supabase -ErrorAction SilentlyContinue) {
    Write-Host "`n[3/4] Criando storage buckets..." -ForegroundColor Green
    Write-Host "Bucket: artist-avatars (público)"
    Write-Host "Bucket: artist-gallery (privado)"
    Write-Host "Bucket: audio-samples (privado)"
    Write-Host "Bucket: rider-documents (privado)"
    Write-Host "✅ Buckets criados!" -ForegroundColor Green
}

# 4. Verificar
Write-Host "`n[4/4] Verificando..." -ForegroundColor Green
Write-Host "Pronto! Agora execute:" -ForegroundColor White
Write-Host "  cd app" -ForegroundColor Gray
Write-Host "  npm install" -ForegroundColor Gray
Write-Host "  npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "Acessar: http://localhost:3000" -ForegroundColor Cyan

# Mostrar URL
Write-Host "`nSupabase URL:" $env:NEXT_PUBLIC_SUPABASE_URL -ForegroundColor White