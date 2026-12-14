#!/bin/bash
# Supabase CLI Helper Scripts for ShowBiz
# Usage: ./supabase-helpers.sh [command]

set -e

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo_header() {
  echo -e "${GREEN}=== $1 ===${NC}"
}

echo_step() {
  echo -e "${YELLOW}→ $1${NC}"
}

error() {
  echo -e "${RED}✗ $1${NC}"
  exit 1
}

# Initialize link to remote project
link_project() {
  echo_header "Link to Supabase Project"
  echo "Este comando conecta o projeto local ao Supabase Dashboard"
  read -p "Project ref (ex: abc123): " PROJECT_REF

  cd "$PROJECT_DIR"
  supabase link --project-ref "$PROJECT_REF" || error "Falha ao linkar projeto"
}

# Apply migrations to remote project
push_migrations() {
  echo_header "Push Migrations to Remote"
  echo "Este comando aplica as migrações SQL ao Supabase remote"

  cd "$PROJECT_DIR"
  supabase db push || error "Falha ao aplicar migrações"
}

# Reset database (local or remote)
reset_db() {
  echo_header "Reset Database"
  echo "Este comando recria o banco de dados"

  if [ "$1" == "--remote" ]; then
    cd "$PROJECT_DIR"
    supabase db reset --remote || error "Falha no reset remote"
  else
    cd "$PROJECT_DIR"
    supabase db reset || error "Falha no reset local"
  fi
}

# Run a SQL query on remote
run_sql() {
  echo_header "Run SQL Query"
  if [ -z "$1" ]; then
    echo "Usage: $0 run-sql <sql-file>"
    echo "Exemplo: $0 run-sql ./supabase/consolidated-schema.sql"
    exit 1
  fi

  cd "$PROJECT_DIR"
  supabase db remote --query "$1" || error "Falha ao executar SQL"
}

# Show status
status() {
  echo_header "Project Status"
  cd "$PROJECT_DIR"

  echo -e "\n${GREEN}Migrações locais:${NC}"
  ls -la supabase/migrations/

  echo -e "\n${GREEN}Arquivos SQL:${NC}"
  ls -la supabase/*.sql

  echo -e "\n${GREEN}Configuração:${NC}"
  if [ -f supabase/config.jsonc ]; then
    echo "supabase/config.jsonc - ✓ presente"
  else
    echo "supabase/config.jsonc - ✗ não encontrado"
  fi
}

# Create storage buckets
create_buckets() {
  echo_header "Create Storage Buckets"
  echo "Configurar buckets manualmente no Supabase Dashboard:"
  echo ""
  echo "1. Vá para Storage > Buckets > Create bucket"
  echo "2. Crie os seguintes buckets:"
  echo "   - artist_profiles (público)"
  echo "   - artist_covers (público)"
  echo "   - artist_gallery (privado)"
  echo "   - audio_samples (privado)"
  echo "   - video_previews (privado)"
  echo "   - rider_documents (privado)"
  echo ""
  echo "3. Configure limites de arquivo:"
  echo "   - artist_profiles: 2MB"
  echo "   - artist_covers: 5MB"
  echo "   - artist_gallery: 10MB"
  echo "   - audio_samples: 50MB"
  echo "   - video_previews: 100MB"
  echo "   - rider_documents: 10MB"
}

# Create seed data
create_seed() {
  echo_header "Create Seed Data"

  cd "$PROJECT_DIR"
  if [ -f supabase/seed.sql ]; then
    echo "Seed file found: supabase/seed.sql"
    echo "Execute manualmente no SQL Editor do dashboard ou use:"
    echo "  supabase db reset"
  else
    error "Arquivo seed.sql não encontrado"
  fi
}

# Deploy to Vercel
deploy() {
  echo_header "Deploy to Vercel"
  echo "Este script faz deploy automático para Vercel"

  cd "$PROJECT_DIR/app"

  if ! command -v vercel &> /dev/null; then
    echo "Instalando Vercel CLI..."
    npm install -g vercel
  fi

  echo "Faça login no Vercel (se ainda não fez)..."
  vercel login

  echo "Iniciando deploy..."
  vercel --prod
}

# Main command router
case "$1" in
  link)
    link_project
    ;;
  push)
    push_migrations
    ;;
  reset)
    reset_db "$2"
    ;;
  run-sql)
    run_sql "$2"
    ;;
  status)
    status
    ;;
  buckets)
    create_buckets
    ;;
  seed)
    create_seed
    ;;
  deploy)
    deploy
    ;;
  *)
    echo "ShowBiz Supabase CLI Helpers"
    echo ""
    echo "Usage: $0 [command]"
    echo ""
    echo "Commands:"
    echo "  link       - Link local project to Supabase remote"
    echo "  push       - Push migrations to remote project"
    echo "  reset      - Reset database (--remote for remote)"
    echo "  run-sql    - Run SQL file (requires file path)"
    echo "  status     - Show project status"
    echo "  buckets    - Show bucket creation instructions"
    echo "  seed       - Show seed data instructions"
    echo "  deploy     - Deploy to Vercel"
    echo ""
    echo "Exemplo: $0 push"
    ;;
esac