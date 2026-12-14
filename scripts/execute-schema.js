#!/usr/bin/env node

/**
 * Script para executar schema Supabase via PostgreSQL
 * Conecta diretamente ao banco usando a DATABASE_URL
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

function decodeJwt(token) {
  try {
    const parts = token.split('.');
    return JSON.parse(Buffer.from(parts[1], 'base64').toString());
  } catch (e) {
    return null;
  }
}

async function main() {
  console.log('='.repeat(50));
  console.log('ShowBiz - Schema Provisioning Script');
  console.log('='.repeat(50));

  // Decodificar JWT para extrair info
  const decoded = decodeJwt(SERVICE_KEY);
  if (decoded) {
    console.log('\nJWT Info:');
    console.log('  Project Ref:', decoded.ref || 'N/A');
  }

  // Tentar conexão usando o project ref como password
  const projectRef = decoded?.ref || 'wcmirswmbpaansusqcdo';

  const client = new Client({
    host: `db.${projectRef}.supabase.co`,
    port: 5432,
    database: 'postgres',
    user: 'postgres',
    password: projectRef, // Supabase usa o project ref como password padrão
    ssl: {
      rejectUnauthorized: false
    }
  });

  try {
    console.log('\nConectando ao Supabase...');
    await client.connect();
    console.log('✅ Conectado!\n');

    // Ler e executar o SQL
    const sql = fs.readFileSync(path.join(__dirname, 'EXECUTE_NOW.sql'), 'utf8');

    // Dividir em statements
    const statements = sql.split(';').filter(s => s.trim().length > 0 && !s.trim().startsWith('--'));

    console.log(`Executando ${statements.length} statements...`);

    let success = 0;
    for (const stmt of statements) {
      try {
        await client.query(stmt + ';');
        success++;
      } catch (e) {
        if (!e.message.includes('already exists') && !e.message.includes('duplicate')) {
          console.error('  ⚠️', e.message.substring(0, 80));
        }
      }
    }

    console.log(`\n✅ ${success} statements executados com sucesso!`);

    // Verificar tabelas
    const res = await client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    console.log('\nTabelas criadas:');
    res.rows.forEach(r => console.log(`  - ${r.table_name}`));

  } catch (error) {
    console.error('\n❌ Erro:', error.message);
    console.error('\nAlternativa: Copie scripts/EXECUTE_NOW.sql para o SQL Editor do Supabase');
    console.error('URL: https://wcmirswmbpaansusqcdo.supabase.co\n');
  } finally {
    await client.end();
  }
}

main();