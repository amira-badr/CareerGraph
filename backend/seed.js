const driver = require('./db');
require('dotenv').config();

async function seed() {
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    console.log('🧹 Clearing old data...');
    await session.run('MATCH (n) DETACH DELETE n');

    console.log('🌱 Seeding rich and realistic CareerGraph data to CognoDB...');
    await session.run(`
      // 1. Create Persons
      CREATE (p1:Person {name: "Amira Badr", title: "Full Stack Developer"})
      CREATE (p2:Person {name: "John Doe", title: "Frontend Specialist"})
      CREATE (p3:Person {name: "Sarah Smith", title: "Backend Engineer"})

      // 2. Create Projects (Wexa Requirement)
      CREATE (pr1:Project {name: "CareerGraph", description: "Interactive Career & Skill Graph Platform"})
      CREATE (pr2:Project {name: "Fluxy Social", description: "Social Media Web App"})
      CREATE (pr3:Project {name: "Luna E-Commerce", description: "Luxury Sanitary Store App"})

      // 3. Create Skills
      CREATE (s1:Skill {name: "React"})
      CREATE (s2:Skill {name: "JavaScript"})
      CREATE (s3:Skill {name: "Node.js"})
      CREATE (s4:Skill {name: "MongoDB"})
      CREATE (s5:Skill {name: "Tailwind CSS"})
      CREATE (s6:Skill {name: "TypeScript"})
      CREATE (s7:Skill {name: "GraphQL"})
      CREATE (s8:Skill {name: "Python"})

      // 4. Create Companies
      CREATE (c1:Company {name: "Wexa"})
      CREATE (c2:Company {name: "TechCorp"})
      CREATE (c3:Company {name: "InnovateX"})

      // 5. Create Jobs
      CREATE (j1:Job {title: "Senior Full Stack Developer", level: "Senior"})
      CREATE (j2:Job {title: "Frontend Engineer", level: "Mid"})
      CREATE (j3:Job {title: "Backend Developer", level: "Senior"})

      // 6. Relationships: Person -> HAS_SKILL -> Skill
      CREATE (p1)-[:HAS_SKILL]->(s1)
      CREATE (p1)-[:HAS_SKILL]->(s2)
      CREATE (p1)-[:HAS_SKILL]->(s3)
      CREATE (p1)-[:HAS_SKILL]->(s4)
      CREATE (p1)-[:HAS_SKILL]->(s5)

      CREATE (p2)-[:HAS_SKILL]->(s1)
      CREATE (p2)-[:HAS_SKILL]->(s2)
      CREATE (p2)-[:HAS_SKILL]->(s5)

      CREATE (p3)-[:HAS_SKILL]->(s3)
      CREATE (p3)-[:HAS_SKILL]->(s6)
      CREATE (p3)-[:HAS_SKILL]->(s8)

      // 7. Relationships: Person -> WORKED_ON -> Project
      CREATE (p1)-[:WORKED_ON]->(pr1)
      CREATE (p1)-[:WORKED_ON]->(pr2)
      CREATE (p2)-[:WORKED_ON]->(pr3)
      CREATE (p3)-[:WORKED_ON]->(pr1)

      // 8. Relationships: Skill -> REQUIRED_FOR -> Job
      CREATE (s1)-[:REQUIRED_FOR]->(j1)
      CREATE (s2)-[:REQUIRED_FOR]->(j1)
      CREATE (s3)-[:REQUIRED_FOR]->(j1)
      CREATE (s4)-[:REQUIRED_FOR]->(j1)

      CREATE (s1)-[:REQUIRED_FOR]->(j2)
      CREATE (s2)-[:REQUIRED_FOR]->(j2)
      CREATE (s5)-[:REQUIRED_FOR]->(j2)

      CREATE (s3)-[:REQUIRED_FOR]->(j3)
      CREATE (s6)-[:REQUIRED_FOR]->(j3)
      CREATE (s8)-[:REQUIRED_FOR]->(j3)

      // 9. Relationships: Job -> OFFERED_BY -> Company
      CREATE (j1)-[:OFFERED_BY]->(c1)
      CREATE (j2)-[:OFFERED_BY]->(c2)
      CREATE (j3)-[:OFFERED_BY]->(c3)
    `);

    console.log('✅ Rich seeding completed successfully with Projects and Nodes!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await session.close();
    process.exit(0);
  }
}

seed();