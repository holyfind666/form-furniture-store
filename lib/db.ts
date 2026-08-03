import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

export interface Order {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  comment: string;
  items: { id: string; name: string; price: number; quantity: number; image: string }[];
  total: number;
  status: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

interface DB {
  orders: Order[];
  contacts: ContactMessage[];
}

function readDB(): DB {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch {
    return { orders: [], contacts: [] };
  }
}

function writeDB(data: DB): void {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export function saveOrder(order: Omit<Order, 'id' | 'createdAt'>): Order {
  const db = readDB();
  const newOrder: Order = {
    ...order,
    id: Date.now().toString(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  db.orders.push(newOrder);
  writeDB(db);
  return newOrder;
}

export function saveContact(contact: Omit<ContactMessage, 'id' | 'createdAt'>): ContactMessage {
  const db = readDB();
  const newContact: ContactMessage = {
    ...contact,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  db.contacts.push(newContact);
  writeDB(db);
  return newContact;
}