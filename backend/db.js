const neo4j = require('neo4j-driver');
require('dotenv').config();

const uri = process.env.NEO4J_URI;
const user = process.env.NEO4J_USERNAME;
const password = process.env.NEO4J_PASSWORD;

const driver = neo4j.driver(uri, neo4j.auth.basic(user, password));

// دالة لاختبار الاتصال فور بدء السيرفر
const testConnection = async () => {
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    const result = await session.run('RETURN "Neo4j Connected Successfully!" AS message');
    console.log(`✅ ${result.records[0].get('message')}`);
  } catch (error) {
    console.error('❌ Failed to connect to Neo4j:', error.message);
  } finally {
    await session.close();
  }
};

testConnection();

module.exports = driver;