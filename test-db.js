const { Client } = require('pg');

const client = new Client({
  host: 'localhost',
  user: 'postgres',
  password: 'kitchenAdmin',
  database: 'connect_food',
});

client.connect()
  .then(() => console.log('Conexão bem-sucedida!'))
  .catch(err => console.error('Erro de conexão:', err))
  .finally(() => client.end());