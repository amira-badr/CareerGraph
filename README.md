# 🚀 CareerGraph - Interactive Career & Skill Graph Application

CareerGraph is a Full Stack web application powered by **CognoDB Cloud** (Graph Database) that maps career paths, skills, companies, and jobs. It calculates real-time job matching percentages and offers dynamic visual graph exploration and Cypher query execution.

---

## 💡 Why a Graph Database?

Relational databases (SQL) struggle with multi-hop relationships (e.g., _Which skills does Person X have that match Job Y offered by Company Z?_), requiring complex, expensive multi-table `JOIN` operations.

Using **CognoDB (openCypher)** allows us to:

- Model connections naturally as Nodes and Relationships (`Person -> HAS_SKILL -> Skill -> REQUIRED_FOR -> Job -> OFFERED_BY -> Company`).
- Traverse across multiple hops seamlessly in constant time ($O(1)$ complexity per hop).
- Calculate job recommendation match percentages effortlessly using graph patterns.

---

## 📊 Data Model Diagram
