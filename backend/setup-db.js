import { Client } from 'pg';
import { config } from './config.js';

async function setupDatabase() {
  const clientConfig = {
    host: config.database.host,
    port: config.database.port,
    user: config.database.user,
    database: 'postgres', // Connect to default postgres database first
  };

  // Only add password if it's provided
  if (config.database.password) {
    clientConfig.password = config.database.password;
  }

  const client = new Client(clientConfig);

  try {
    await client.connect();
    console.log('Connected to PostgreSQL');

    // Check if database exists
    const dbExists = await client.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [config.database.name]
    );

    if (dbExists.rows.length === 0) {
      // Create database
      await client.query(`CREATE DATABASE ${config.database.name}`);
      console.log(`Database '${config.database.name}' created successfully`);
    } else {
      console.log(`Database '${config.database.name}' already exists`);
    }
  } catch (error) {
    console.error('Error setting up database:', error.message);
  } finally {
    await client.end();
  }
}

setupDatabase();
