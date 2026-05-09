const { Client } = require('pg');

async function createDb() {
  const client = new Client({
    user: 'postgres',
    password: 'Rahul@pal5',
    host: 'localhost',
    port: 5432,
    database: 'postgres' // connect to default db first
  });

  try {
    await client.connect();
    console.log('Connected to PostgreSQL server.');
    
    const res = await client.query("SELECT datname FROM pg_database WHERE datname = 'college_db'");
    if (res.rowCount === 0) {
      console.log('Creating database "college_db"...');
      await client.query('CREATE DATABASE college_db');
      console.log('Database created successfully!');
    } else {
      console.log('Database "college_db" already exists.');
    }
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

createDb();
