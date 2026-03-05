export interface Module {
  id?: number;
  courseName: string;
  title: string;
  fileName: string;
  type: string;
  link: string;
  size: string;
  createdAt: string;
}

export interface Task {
  id?: number;
  courseName: string;
  title: string;
  jenis: string;
  bentuk: string;
  pengerjaan: string;
  format: string;
  kumpul: string;
  deadline: string;
  desc: string;
  completed: boolean;
}

export interface Event {
  id?: number;
  title: string;
  date: string;
  type: string;
}

export interface Log {
  id?: number;
  message: string;
  user: string;
  time: string;
}

export interface Feedback {
  id: string;
  sender: string;
  kategori: string;
  pesan: string;
  waktu: string;
  reply: string | null;
}

export interface KasHistory {
  id?: number;
  title: string;
  desc: string;
  amount: number;
  icon: string;
}

export interface KasStudent {
  id: number;
  nama: string;
  status: (number | string)[];
}

export interface User {
  role: 'admin' | 'mahasiswa';
  name: string;
  nrp: string;
}
