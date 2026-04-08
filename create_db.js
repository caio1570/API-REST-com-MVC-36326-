const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgres://postgres:postgres@localhost:51214/template1?sslmode=disable',
});

client.connect();

client.query('CREATE DATABASE movies_db;', (err, res) => {
  if (err) {
    console.error(err);
  } else {
    console.log('Database created');
  }
  client.end();
});