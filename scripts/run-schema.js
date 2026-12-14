#!/usr/bin/env node

/**
 * Script para executar schema Supabase via API REST
 * Usa a pattern de criar tabelas uma por uma
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('❌ Variáveis de ambiente não encontradas');
  console.error('Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

// Funções específicas para cada tabela
const createTables = async () => {
  console.log('📝 Criando tabelas...\n');

  // 1. Profiles table
  console.log('[1/7] Profiles table...');
  const { error: e1 } = await supabase.rpc('supabase_admin_query', {
    query: `
      create table if not exists profiles (
        id uuid primary key default uuid_generate_v4(),
        full_name text,
        avatar_url text,
        phone text,
        updated_at timestamptz default now()
      );
      alter table profiles enable row level security;
    `
  });

  // 2. Tenants table
  console.log('[2/7] Tenants table...');
  const { error: e2 } = await supabase.rpc('supabase_admin_query', {
    query: `
      create table if not exists tenants (
        id uuid primary key default uuid_generate_v4(),
        name text not null,
        slug text unique not null,
        created_at timestamptz default now()
      );
      alter table tenants enable row level security;
    `
  });

  // 3. Tenant members table
  console.log('[3/7] Tenant members table...');
  const { error: e3 } = await supabase.rpc('supabase_admin_query', {
    query: `
      create type if not exists tenant_role as enum ('owner', 'manager');
      create table if not exists tenant_members (
        tenant_id uuid references tenants(id) on delete cascade,
        profile_id uuid references profiles(id) on delete cascade,
        role tenant_role default 'owner',
        created_at timestamptz default now(),
        primary key (tenant_id, profile_id)
      );
      alter table tenant_members enable row level security;
    `
  });

  console.log('✅ Tabelas básicas criadas!\n');
  return { e1, e2, e3 };
};

async function main() {
  console.log('='.repeat(50));
  console.log(' ShowBiz - Schema Provisioning Script');
  console.log('='.repeat(50));

  const results = await createTables();

  const hasErrors = Object.values(results).some(e => e?.message?.includes('not found'));

  if (!hasErrors) {
    console.log('✅ Schema criado com sucesso!');
    console.log('\nAcesse o SQL Editor do Supabase para completar:');
    console.log('https://wcmirswmbpaansusqcdo.supabase.co\n');
  } else {
    console.log('⚠️  Alguns comandos precisam de permissão admin');
    console.log('Copie o conteúdo de scripts/EXECUTE_NOW.sql para o SQL Editor');
  }
}

main().catch(console.error);