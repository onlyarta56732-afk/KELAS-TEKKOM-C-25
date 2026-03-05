import Database from 'better-sqlite3';

const db = new Database('app.db');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS modules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseName TEXT,
    title TEXT,
    fileName TEXT,
    type TEXT,
    link TEXT,
    size TEXT,
    createdAt TEXT
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseName TEXT,
    title TEXT,
    jenis TEXT,
    bentuk TEXT,
    pengerjaan TEXT,
    format TEXT,
    kumpul TEXT,
    deadline TEXT,
    desc TEXT,
    completed INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    date TEXT,
    type TEXT
  );

  CREATE TABLE IF NOT EXISTS logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    message TEXT,
    user TEXT,
    time TEXT
  );

  CREATE TABLE IF NOT EXISTS feedbacks (
    id TEXT PRIMARY KEY,
    sender TEXT,
    kategori TEXT,
    pesan TEXT,
    waktu TEXT,
    reply TEXT
  );

  CREATE TABLE IF NOT EXISTS kas_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    desc TEXT,
    amount INTEGER,
    icon TEXT
  );
  
  CREATE TABLE IF NOT EXISTS kas_headers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    header TEXT
  );

  CREATE TABLE IF NOT EXISTS kas_students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT,
    status TEXT -- JSON string of array [0, 1, ...]
  );
`);

// Seed initial data if empty
const checkHeaders = db.prepare('SELECT count(*) as count FROM kas_headers').get() as { count: number };
if (checkHeaders.count === 0) {
  const initialHeaders = ['Sep B1', 'Okt B1', 'Okt B2', 'Nov B1', 'Nov B2', 'LIBUR SMT', 'Feb B2'];
  const insertHeader = db.prepare('INSERT INTO kas_headers (header) VALUES (?)');
  initialHeaders.forEach(h => insertHeader.run(h));
}

const checkStudents = db.prepare('SELECT count(*) as count FROM kas_students').get() as { count: number };
if (checkStudents.count === 0) {
  const students = [
    { nama: "Fernando Brillian Arisando", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Dzaka Zidane Atha'Ariq Sasmita", status: [1, 1, 1, 1, 1, "libur", 1] },
    { nama: "Mishbahul Ayubi", status: [1, 1, 1, 0, 0, "libur", 0] },
    { nama: "Meyco Neyla Pristya Ramadhani", status: [1, 1, 1, 1, 1, "libur", 1] },
    { nama: "Muhammad Adhitya Ramadhani", status: [1, 1, 1, 0, 0, "libur", 0] },
    { nama: "Risnan Ahmad Januar", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Varel Bambang Mirzandi", status: [1, 1, 1, 1, 1, "libur", 1] },
    { nama: "Aqil Nawawi", status: [1, 1, 1, 1, 0, "libur", 0] },
    { nama: "Rizko Prima Arfianto", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Muhammad Ihsan Rijadin", status: [1, 1, 1, 0, 0, "libur", 0] },
    { nama: "Bima Aji Ramadhan Bayu Susanto", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Moh. Rizaldy Firmansyah", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Muhamad Izzat Zaidan", status: [1, 1, 1, 0, 0, "libur", 0] },
    { nama: "Adrian Dwi Firmansyah", status: [1, 1, 0, 0, 0, "libur", 0] },
    { nama: "Nafis Ubaidillah", status: [1, 1, 1, 1, 1, "libur", 1] },
    { nama: "Khairu Farhan Ramadhan", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "M. Amir Aisy Wijaya", status: [1, 1, 1, 0, 0, "libur", 0] },
    { nama: "Mohammad Pujangga Gunawan", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Muhammad Nabil Syah Putra", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Aditya Wahyu Anggara", status: [1, 1, 1, 0, 0, "libur", 0] },
    { nama: "Nadira Farah Parawansa", status: [1, 1, 1, 1, 0, "libur", 0] },
    { nama: "Tasya Aulia Nabila", status: [1, 1, 1, 1, 1, "libur", 1] },
    { nama: "Ridho Trifianto Putra", status: [1, 1, 1, 0, 0, "libur", 0] },
    { nama: "Dimas Dharma Wijaya", status: [1, 1, 0, 0, 0, "libur", 0] },
    { nama: "Faizar Ariq Setyawan", status: [1, 0, 0, 0, 0, "libur", 0] },
    { nama: "Hafidz Abdurrahman Assiddiqie", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Mohammad Rafi Raissandi", status: [1, 1, 1, 1, 1, "libur", 0] },
    { nama: "Dhiaz Nabihan Mahran", status: [1, 1, 1, 0, 0, "libur", 0] }
  ];
  const insertStudent = db.prepare('INSERT INTO kas_students (nama, status) VALUES (?, ?)');
  students.forEach(s => insertStudent.run(s.nama, JSON.stringify(s.status)));
}

const checkKasHistory = db.prepare('SELECT count(*) as count FROM kas_history').get() as { count: number };
if (checkKasHistory.count === 0) {
  const history = [
    { title: "Photobooth (Meiko & Nadira)", desc: "Desember 2025 • Ada Nota", amount: 65000, icon: "bx-camera" },
    { title: "Sampul Abu-abu (Zaka)", desc: "Oktober 2025 • Ada Nota", amount: 36000, icon: "bx-book-bookmark" },
    { title: "Kabel Jumper, Kertas & Cover", desc: "September 2025 • Rizal, Bima, dll", amount: 37000, icon: "bx-plug" }
  ];
  const insertHistory = db.prepare('INSERT INTO kas_history (title, desc, amount, icon) VALUES (?, ?, ?, ?)');
  history.forEach(h => insertHistory.run(h.title, h.desc, h.amount, h.icon));
}

// Migration for tasks.completed
try {
  const tableInfo = db.prepare("PRAGMA table_info(tasks)").all() as any[];
  const hasCompleted = tableInfo.some(col => col.name === 'completed');
  if (!hasCompleted) {
    db.prepare("ALTER TABLE tasks ADD COLUMN completed INTEGER DEFAULT 0").run();
  }
} catch (e) {
  console.error("Migration error:", e);
}

export default db;
