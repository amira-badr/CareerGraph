const express = require('express');
const cors = require('cors');
require('dotenv').config();

const driver = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 1. GET: Graph Data
app.get('/api/graph', async (req, res) => {
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    const result = await session.run('MATCH (n) OPTIONAL MATCH (n)-[r]->(m) RETURN n, r, m LIMIT 100');
    
    const nodesMap = new Map();
    const links = [];

    result.records.forEach((record) => {
      const nodeA = record.get('n');
      if (nodeA) {
        nodesMap.set(nodeA.identity.toString(), {
          id: nodeA.properties.name || nodeA.properties.title || nodeA.identity.toString(),
          label: nodeA.properties.name || nodeA.properties.title || 'Node',
          type: nodeA.labels[0] ? nodeA.labels[0].toLowerCase() : 'node',
        });
      }

      const nodeB = record.get('m');
      if (nodeB) {
        nodesMap.set(nodeB.identity.toString(), {
          id: nodeB.properties.name || nodeB.properties.title || nodeB.identity.toString(),
          label: nodeB.properties.name || nodeB.properties.title || 'Node',
          type: nodeB.labels[0] ? nodeB.labels[0].toLowerCase() : 'node',
        });
      }

      const rel = record.get('r');
      if (rel && nodeA && nodeB) {
        links.push({
          source: nodeA.properties.name || nodeA.properties.title || nodeA.identity.toString(),
          target: nodeB.properties.name || nodeB.properties.title || nodeB.identity.toString(),
          type: rel.type,
        });
      }
    });

    res.status(200).json({
      success: true,
      data: {
        nodes: Array.from(nodesMap.values()),
        links: links,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  } finally {
    await session.close();
  }
});

// 2. GET: Jobs List
app.get('/api/jobs', async (req, res) => {
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    const result = await session.run(`
      MATCH (j:Job)-[:OFFERED_BY]->(c:Company)
      OPTIONAL MATCH (s:Skill)-[:REQUIRED_FOR]->(j)
      RETURN j.title AS title, j.level AS level, c.name AS company, collect(s.name) AS skillsRequired
    `);

    const jobs = result.records.map(record => ({
      title: record.get('title'),
      level: record.get('level'),
      company: record.get('company'),
      skillsRequired: record.get('skillsRequired'),
    }));

    res.status(200).json({ success: true, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  } finally {
    await session.close();
  }
});

// 3. GET: Job Recommendations with Match Percentage
app.get('/api/recommendations/:name', async (req, res) => {
  const personName = req.params.name;
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    const result = await session.run(`
      MATCH (p:Person {name: $personName})-[:HAS_SKILL]->(s:Skill)-[:REQUIRED_FOR]->(j:Job)-[:OFFERED_BY]->(c:Company)
      WITH j, c, collect(s.name) AS userSkills
      MATCH (allSkills:Skill)-[:REQUIRED_FOR]->(j)
      WITH j, c, userSkills, collect(allSkills.name) AS totalRequiredSkills
      RETURN j.title AS title, c.name AS company, userSkills, totalRequiredSkills,
             round((toFloat(size(userSkills)) / size(totalRequiredSkills)) * 100) AS matchPercentage
      ORDER BY matchPercentage DESC
    `, { personName });

    const recommendations = result.records.map(record => ({
      title: record.get('title'),
      company: record.get('company'),
      matchedSkills: record.get('userSkills'),
      totalRequiredSkills: record.get('totalRequiredSkills'),
      matchPercentage: record.get('matchPercentage').toNumber ? record.get('matchPercentage').toNumber() : record.get('matchPercentage'),
    }));

    res.status(200).json({ success: true, data: recommendations });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  } finally {
    await session.close();
  }
});

// 4. GET: Dashboard Real Statistics
app.get('/api/stats', async (req, res) => {
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    const result = await session.run(`
      OPTIONAL MATCH (p:Person) WITH count(p) AS people
      OPTIONAL MATCH (s:Skill) WITH people, count(s) AS skills
      OPTIONAL MATCH (j:Job) WITH people, skills, count(j) AS jobs
      OPTIONAL MATCH (c:Company) WITH people, skills, jobs, count(c) AS companies
      OPTIONAL MATCH (pr:Project) RETURN people, skills, jobs, companies, count(pr) AS projects
    `);

    const record = result.records[0];
    res.status(200).json({
      success: true,
      data: {
        people: record.get('people').toNumber(),
        skills: record.get('skills').toNumber(),
        jobs: record.get('jobs').toNumber(),
        companies: record.get('companies').toNumber(),
        projects: record.get('projects').toNumber(),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  } finally {
    await session.close();
  }
});

// 5. POST: Add New Skill
app.post('/api/skills', async (req, res) => {
  const { name } = req.body;
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  try {
    await session.run(`
      MERGE (s:Skill {name: $name})
      WITH s
      MATCH (p:Person {name: "Amira Badr"})
      MERGE (p)-[:HAS_SKILL]->(s)
    `, { name });

    res.status(200).json({ success: true, message: `Skill ${name} added successfully!` });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  } finally {
    await session.close();
  }
});

// 6. POST: Secured & Controlled Query Execution (Wexa Security Requirement)
app.post('/api/query', async (req, res) => {
  const { type, params } = req.body;
  const session = driver.session({ database: process.env.NEO4J_DATABASE || 'neo4j' });
  
  try {
    let cypherQuery = '';
    let queryParams = params || {};

    switch (type) {
      case 'jobs':
        cypherQuery = `
          MATCH (j:Job)-[:OFFERED_BY]->(c:Company)
          OPTIONAL MATCH (s:Skill)-[:REQUIRED_FOR]->(j)
          RETURN j.title AS title, j.level AS level, c.name AS company, collect(s.name) AS skillsRequired
        `;
        break;

      case 'recommendations':
        cypherQuery = `
          MATCH (p:Person {name: $personName})-[:HAS_SKILL]->(s:Skill)-[:REQUIRED_FOR]->(j:Job)-[:OFFERED_BY]->(c:Company)
          WITH j, c, collect(s.name) AS userSkills
          MATCH (allSkills:Skill)-[:REQUIRED_FOR]->(j)
          WITH j, c, userSkills, collect(allSkills.name) AS totalRequiredSkills
          RETURN j.title AS title, c.name AS company, userSkills, totalRequiredSkills,
                 round((toFloat(size(userSkills)) / size(totalRequiredSkills)) * 100) AS matchPercentage
          ORDER BY matchPercentage DESC
        `;
        break;

      case 'stats':
        cypherQuery = `
          OPTIONAL MATCH (p:Person) WITH count(p) AS people
          OPTIONAL MATCH (s:Skill) WITH people, count(s) AS skills
          OPTIONAL MATCH (j:Job) WITH people, skills, count(j) AS jobs
          OPTIONAL MATCH (c:Company) WITH people, skills, jobs, count(c) AS companies
          OPTIONAL MATCH (pr:Project) RETURN people, skills, jobs, companies, count(pr) AS projects
        `;
        break;

      case 'multihop':
        // مثال على استعلام متعدد الوصلات (Multi-Hop Traversal) مطلوب في الاختبار
        cypherQuery = `
          MATCH path = (p:Person {name: $personName})-[:HAS_SKILL]->(s:Skill)-[:REQUIRED_FOR]->(j:Job)-[:OFFERED_BY]->(c:Company)
          RETURN path
          LIMIT 25
        `;
        break;

      default:
        return res.status(400).json({ success: false, error: 'Invalid or unauthorized query type specified.' });
    }

    const result = await session.run(cypherQuery, queryParams);
    const records = result.records.map(r => r.toObject());
    
    res.status(200).json({ success: true, data: records });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  } finally {
    await session.close();
  }
});

app.listen(PORT, () => {
  console.log(`🚀 CareerGraph Backend Server running on http://localhost:${PORT}`);
});