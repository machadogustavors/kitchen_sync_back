const { Client } = require('pg');

async function checkTables() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'machado',
    database: 'kitchen_sync',
  });

  try {
    await client.connect();
    console.log('✅ Conectado ao banco de dados\n');

    const result = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);

    if (result.rows.length === 0) {
      console.log('❌ Nenhuma tabela encontrada!');
      console.log('\n📝 Reinicie o servidor para criar as tabelas automaticamente.');
    } else {
      console.log('📊 Tabelas criadas:');
      console.log('═══════════════════════════════════');
      result.rows.forEach((row, index) => {
        console.log(`${index + 1}. ${row.table_name}`);
      });
      console.log('\n✅ Total:', result.rows.length, 'tabelas');
    }
  } catch (error) {
    console.error('❌ Erro:', error.message);
  } finally {
    await client.end();
  }
}

checkTables();
