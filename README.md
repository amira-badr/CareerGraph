# 🚀 CareerGraph - Interactive Career & Skill Graph Application

CareerGraph is a Full Stack web application powered by **CognoDB Cloud** (Graph Database) that maps career paths, skills, companies, and jobs. It calculates real-time job matching percentages and offers dynamic visual graph exploration and secured Cypher query execution.

---

## 🌐 Live Demo & Repository

- **Live Demo:** [https://career-graph-topaz.vercel.app](https://career-graph-topaz.vercel.app)
- **GitHub Repository:** [https://github.com/amira-badr/CareerGraph](https://github.com/amira-badr/CareerGraph)

---

## 💡 Why a Graph Database?

Relational databases (SQL) struggle with multi-hop relationships (e.g., _Which skills does Person X have that match Job Y offered by Company Z?_), requiring complex, expensive multi-table `JOIN` operations.

Using **CognoDB (openCypher)** allows us to:

- Model connections naturally as Nodes and Relationships (`Person -> HAS_SKILL -> Skill -> REQUIRED_FOR -> Job -> OFFERED_BY -> Company`).
- Execute multi-hop graph traversals across multiple relationship levels smoothly.
- Calculate job recommendation match percentages based on matched and required skills efficiently using graph patterns.

---

## 📊 Data Model Diagram

```text
Person
  │
  ├── HAS_SKILL ──> Skill
  │                    │
  │                    └── REQUIRED_FOR ──> Job
  │                                           │
  │                                           └── OFFERED_BY ──> Company
  │
  └── WORKED_ON ──> Project
```
