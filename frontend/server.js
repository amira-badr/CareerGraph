const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// البيانات المبدئية للـ Graph
const graphData = {
  nodes: [
    { id: 'Amira', label: 'Amira', type: 'person' },
    { id: 'React', label: 'React', type: 'skill' },
    { id: 'JavaScript', label: 'JavaScript', type: 'skill' },
    { id: 'Node.js', label: 'Node.js', type: 'skill' },
    { id: 'Frontend Developer', label: 'Frontend Developer', type: 'job' },
    { id: 'Full Stack Developer', label: 'Full Stack Developer', type: 'job' },
    { id: 'Wexa', label: 'Wexa', type: 'company' },
  ],
  links: [
    { source: 'Amira', target: 'React' },
    { source: 'Amira', target: 'JavaScript' },
    { source: 'Amira', target: 'Node.js' },
    { source: 'React', target: 'Frontend Developer' },
    { source: 'JavaScript', target: 'Full Stack Developer' },
    { source: 'Node.js', target: 'Full Stack Developer' },
    { source: 'Full Stack Developer', target: 'Wexa' },
  ],
};

// مسارات الـ API
app.get('/api/graph', (req, res) => {
  res.json(graphData);
});

app.post('/api/skills', (req, res) => {
  const { skillName } = req.body;
  if (!skillName) {
    return res.status(400).json({ error: 'Skill name is required' });
  }
  
  const newNode = { id: skillName, label: skillName, type: 'skill' };
  graphData.nodes.push(newNode);
  graphData.links.push({ source: 'Amira', target: skillName });

  res.status(201).json({ message: 'Skill added to graph', node: newNode });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});