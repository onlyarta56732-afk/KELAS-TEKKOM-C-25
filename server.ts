import express from "express";
import { createServer as createViteServer } from "vite";
import db from "./src/db";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes

  // Modules
  app.get("/api/modules", (req, res) => {
    const { courseName } = req.query;
    let query = 'SELECT * FROM modules';
    const params = [];
    if (courseName) {
      query += ' WHERE courseName = ?';
      params.push(courseName);
    }
    const modules = db.prepare(query).all(...params);
    res.json(modules);
  });

  app.post("/api/modules", (req, res) => {
    const { courseName, title, fileName, type, link, size, createdAt } = req.body;
    const stmt = db.prepare('INSERT INTO modules (courseName, title, fileName, type, link, size, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const info = stmt.run(courseName, title, fileName, type, link, size, createdAt);
    res.json({ id: info.lastInsertRowid });
  });

  app.delete("/api/modules/:id", (req, res) => {
    const { id } = req.params;
    db.prepare('DELETE FROM modules WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // Tasks
  app.get("/api/tasks", (req, res) => {
    const { courseName } = req.query;
    let query = 'SELECT * FROM tasks';
    const params = [];
    if (courseName) {
      query += ' WHERE courseName = ?';
      params.push(courseName);
    }
    const tasks = db.prepare(query).all(...params);
    res.json(tasks);
  });

  app.post("/api/tasks", (req, res) => {
    const { courseName, title, jenis, bentuk, pengerjaan, format, kumpul, deadline, desc, completed } = req.body;
    const stmt = db.prepare('INSERT INTO tasks (courseName, title, jenis, bentuk, pengerjaan, format, kumpul, deadline, desc, completed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    const info = stmt.run(courseName, title, jenis, bentuk, pengerjaan, format, kumpul, deadline, desc, completed ? 1 : 0);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/tasks/:id", (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    const stmt = db.prepare('UPDATE tasks SET completed = ? WHERE id = ?');
    stmt.run(completed ? 1 : 0, id);
    res.json({ success: true });
  });

  // Events
  app.get("/api/events", (req, res) => {
    const events = db.prepare('SELECT * FROM events').all();
    res.json(events);
  });

  app.post("/api/events", (req, res) => {
    const { title, date, type } = req.body;
    const stmt = db.prepare('INSERT INTO events (title, date, type) VALUES (?, ?, ?)');
    const info = stmt.run(title, date, type);
    res.json({ id: info.lastInsertRowid });
  });

  app.delete("/api/events/:id", (req, res) => {
    const { id } = req.params;
    db.prepare('DELETE FROM events WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // Logs
  app.get("/api/logs", (req, res) => {
    const logs = db.prepare('SELECT * FROM logs ORDER BY id DESC LIMIT 20').all();
    res.json(logs);
  });

  app.post("/api/logs", (req, res) => {
    const { message, user, time } = req.body;
    const stmt = db.prepare('INSERT INTO logs (message, user, time) VALUES (?, ?, ?)');
    stmt.run(message, user, time);
    res.json({ success: true });
  });

  // Feedbacks
  app.get("/api/feedbacks", (req, res) => {
    const feedbacks = db.prepare('SELECT * FROM feedbacks').all();
    res.json(feedbacks);
  });

  app.post("/api/feedbacks", (req, res) => {
    const { id, sender, kategori, pesan, waktu, reply } = req.body;
    const stmt = db.prepare('INSERT INTO feedbacks (id, sender, kategori, pesan, waktu, reply) VALUES (?, ?, ?, ?, ?, ?)');
    stmt.run(id, sender, kategori, pesan, waktu, reply);
    res.json({ success: true });
  });

  app.put("/api/feedbacks/:id", (req, res) => {
    const { id } = req.params;
    const { reply } = req.body;
    const stmt = db.prepare('UPDATE feedbacks SET reply = ? WHERE id = ?');
    stmt.run(reply, id);
    res.json({ success: true });
  });

  // Kas History
  app.get("/api/kas_history", (req, res) => {
    const history = db.prepare('SELECT * FROM kas_history ORDER BY id DESC').all();
    res.json(history);
  });

  app.post("/api/kas_history", (req, res) => {
    const { title, desc, amount, icon } = req.body;
    const stmt = db.prepare('INSERT INTO kas_history (title, desc, amount, icon) VALUES (?, ?, ?, ?)');
    const info = stmt.run(title, desc, amount, icon);
    res.json({ id: info.lastInsertRowid });
  });

  // Kas Headers
  app.get("/api/kas_headers", (req, res) => {
    const headers = db.prepare('SELECT header FROM kas_headers ORDER BY id ASC').all();
    res.json(headers.map((h: any) => h.header));
  });
  
  app.post("/api/kas_headers", (req, res) => {
      const { header } = req.body;
      const stmt = db.prepare('INSERT INTO kas_headers (header) VALUES (?)');
      stmt.run(header);
      res.json({ success: true });
  });

  // Kas Students
  app.get("/api/kas_students", (req, res) => {
    const students = db.prepare('SELECT * FROM kas_students').all();
    const parsed = students.map((s: any) => ({
      ...s,
      status: JSON.parse(s.status)
    }));
    res.json(parsed);
  });

  app.put("/api/kas_students/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const stmt = db.prepare('UPDATE kas_students SET status = ? WHERE id = ?');
    stmt.run(JSON.stringify(status), id);
    res.json({ success: true });
  });
  
  // Update all students (e.g. adding a new week)
  app.post("/api/kas_students/update_all", (req, res) => {
      const { students } = req.body; // Expect array of students
      const updateStmt = db.prepare('UPDATE kas_students SET status = ? WHERE id = ?');
      const transaction = db.transaction((studentsToUpdate) => {
          for (const s of studentsToUpdate) {
              updateStmt.run(JSON.stringify(s.status), s.id);
          }
      });
      transaction(students);
      res.json({ success: true });
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
