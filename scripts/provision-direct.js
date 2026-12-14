#!/usr/bin/env node

/**
 * Script de proisionamento direto do Supabase
 * Executa os scripts SQL via REST API
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wcmirswmbpaansusqcdo.supabase.co';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SERVICE_ROLE_KEY) {
  console.error('❌ SUPABASE_SERVICE_ROLE_KEY não encontrado no .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

async function executeSQL(sqlFile) {
  console.log(`\n📝 Executando: ${sqlFile}`);

  const sqlPath = path.join(__dirname, sqlFile);
  const sql = fs.readFileSync(sqlPath, 'utf8');

  try {
    const { data, error } = await supabase.rpc('supabase_admin_query', {
      query: sql
    });

    if (error) {
      console.error(`❌ Erro ao executar ${sqlFile}:`, error.message);
      return false;
    }

    console.log(`✅ ${sqlFile} executado com sucesso`);
    return true;
  } catch (err) {
    console.error(`❌ Erro inesperado:`, err.message);
    return false;
  }
}

async function main() {
  console.log('='.repeat(50));
  console.log(' ShowBiz - Provisão Direta');
  console.log('='.repeat(50));

  // Etapa 1: Schema principal
  console.log('\n[1/2] Schema Principal...');
  const success1 = await executeSQL('EXECUTE_NOW.sql');

  // Etapa 2: Storage buckets
  console.log('\n[2/2] Storage Buckets...');
  const success2 = await executeSQL('SETUP_STORAGE.sql');

  if (success1 && success2) {
    console.log('\n✅ Provisão concluída com sucesso!');
    console.log('\nPróximos passos:');
    console.log('  cd app && npm run dev');
    console.log('  Acessar: http://localhost:3000');
  } else {
    console.log('\n❌ Provisão parcial - verifique os erros acima');
    process.exit(1);
  }
}

main();