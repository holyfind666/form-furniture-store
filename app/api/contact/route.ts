import { NextRequest, NextResponse } from 'next/server';
import { saveContact } from '@/lib/db';

export async function POST(request: NextRequest) {
  const { name, email, message } = await request.json();
  
  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Все поля обязательны' }, { status: 400 });
  }

  const contact = saveContact({ name, email, message });
  return NextResponse.json({ success: true, contact });
}
