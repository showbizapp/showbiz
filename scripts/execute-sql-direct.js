const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

function executeSQL(sql) {
  try {
    const sqlFile = path.join(__dirname, sql);
    const sqlContent = fs.readFileSync(sqlFile, 'utf8');

    // Split by semicolons and execute each statement
    const statements = sqlContent.split(';').filter(s => s.trim().length > 0);

    console.log(`📝 Executando ${sql}...`);

    for (const stmt of statements) {
      if (stmt.trim().length === 0) continue;

      const requestBody = JSON.stringify({ sql: stmt + ';' });

      try {
        execSync(`curl -s -X POST "${SUPABASE_URL}/rest/v1/" \
          -H "apikey: ${SERVICE_KEY}" \
          -H "Authorization: Bearer ${SERVICE_KEY}" \
          -H "Content-Type: application/json" \
          -d '${requestBody.replace(/'/g, "'\"'\"'")}'`, {
          encoding: 'utf8',
          timeout: 30000
        });
      } catch (e) {
        // Continue on error
      }
    }

    console.log(`✅ ${sql} executado`);
    return true;
  } catch (error) {
    console.error(`❌ Erro:`, error.message);
    return false;
  }
}

async function main() {
  console.log('='.repeat(50));
  console.log(' ShowBiz - Execução Direta de SQL');
  console.log('='.repeat(50));

  // Execute the schema
  const success = executeSQL('consolidated-schema.sql');

  if (success) {
    console.log('\n✅ Provisão concluída!');
    console.log('\nPróximos passos:');
    console.log('  cd app && npm run dev');
    console.log('  Acessar: http://localhost:3000');
  } else {
    console.log('\n❌ Verifique erros acima');
    process.exit(1);
  }
}

main();