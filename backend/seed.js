const driver = require('./db');
require('dotenv').config();

async function seed() {
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    console.log('🧹 Clearing old data...');
    await session.run('MATCH (n) DETACH DELETE n');

    console.log('🌱 Seeding new CareerGraph data to CognoDB...');
    await session.run(`
      // Create Person
      CREATE (p:Person {name: "Amira Badr", title: "Full Stack Developer"})

      // Create Skills
      CREATE (s1:Skill {name: "React"})
      CREATE (s2:Skill {name: "JavaScript"})
      CREATE (s3:Skill {name: "Node.js"})
      CREATE (s4:Skill {name: "MongoDB"})
      CREATE (s5:Skill {name: "Tailwind CSS"})

      // Create Companies
      CREATE (c1:Company {name: "Wexa"})
      CREATE (c2:Company {name: "TechCorp"})

      // Create Jobs
      CREATE (j1:Job {title: "Full Stack Developer", level: "Senior"})
      CREATE (j2:Job {title: "Frontend Engineer", level: "Mid"})

      // Relationships
      CREATE (p)-[:HAS_SKILL]->(s1)
      CREATE (p)-[:HAS_SKILL]->(s2)
      CREATE (p)-[:HAS_SKILL]->(s3)
      CREATE (p)-[:HAS_SKILL]->(s4)
      CREATE (p)-[:HAS_SKILL]->(s5)

      CREATE (s1)-[:REQUIRED_FOR]->(j1)
      CREATE (s2)-[:REQUIRED_FOR]->(j1)
      CREATE (s3)-[:REQUIRED_FOR]->(j1)

      CREATE (s1)-[:REQUIRED_FOR]->(j2)
      CREATE (s2)-[:REQUIRED_FOR]->(j2)
      CREATE (s5)-[:REQUIRED_FOR]->(j2)

      CREATE (j1)-[:OFFERED_BY]->(c1)
      CREATE (j2)-[:OFFERED_BY]->(c2)
    `);

    console.log('✅ Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await session.close();
    process.exit(0);
  }
}

seed();