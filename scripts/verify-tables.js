const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

async function checkTables() {
  console.log('🔍 Verificando tabelas no Supabase...\n');

  const tables = ['profiles', 'tenants', 'tenant_members', 'plans', 'subscriptions', 'artist_dna', 'artist_search_index'];

  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('*').limit(1);

    if (error) {
      if (error.code === 'PGRST205') {
        console.log(`❌ ${table}: Tabela não existe`);
      } else {
        console.log(`⚠️  ${table}: ${error.message}`);
      }
    } else {
      console.log(`✅ ${table}: Existe (${data.length} registros)`);
    }
  }
}

checkTables().catch(console.error);