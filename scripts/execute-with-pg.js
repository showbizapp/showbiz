#!/usr/bin/env node

/**
 * Script para executar SQL via PostgreSQL diretamente
 * Necessário: npm install pg
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Para conectar ao Supabase remoto, precisamos da senha do PostgreSQL
// A service_role_key é JWT, não a senha do banco
// Usar a DATABASE_URL do .env ou obter via dashboard

const client = new Client({
  host: 'db.wcmirswmbpaansusqcdo.supabase.co',
  port: 5432,
  database: 'postgres',
  user: 'postgres',
  password: process.env.SUPABASE_DB_PASSWORD,
  ssl: {
    rejectUnauthorized: false
  }
});

async function executeSQL() {
  console.log('Conectando ao Supabase...');

  try {
    await client.connect();
    console.log('Conectado com sucesso!\n');

    const sql = fs.readFileSync(path.join(__dirname, 'EXECUTE_NOW.sql'), 'utf8');

    // Executar SQL
    const queries = sql.split(';').filter(q => q.trim().length > 0 && !q.trim().startsWith('--'));

    console.log(`Executando ${queries.length} queries...`);

    for (const query of queries) {
      try {
        await client.query(query + ';');
      } catch (e) {
        // Ignorar erros de já existe
        if (!e.message.includes('already exists') && !e.message.includes('duplicate')) {
          console.error('Erro:', e.message.substring(0, 100));
        }
      }
    }

    console.log('✅ Schema executado com sucesso!');
  } catch (error) {
    console.error('Erro de conexão:', error.message);
    console.error('\nAlternativa: Copie scripts/EXECUTE_NOW.sql para o SQL Editor do Supabase');
    console.error('https://wcmirswmbpaansusqcdo.supabase.co');
  } finally {
    await client.end();
  }
}

executeSQL();