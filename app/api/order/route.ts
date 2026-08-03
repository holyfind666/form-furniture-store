import { NextRequest, NextResponse } from 'next/server';
import { saveOrder } from '@/lib/db';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, phone, email, address, comment, items, total } = body;

  if (!name || !phone || !items?.length) {
    return NextResponse.json({ error: 'Имя, телефон и товары обязательны' }, { status: 400 });
  }

  const order = saveOrder({ name, phone, email: email || '', address: address || '', comment: comment || '', items, total });

  const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    const text = `🛍 *Новый заказ #${order.id.slice(-6)}*\n\n👤 *Имя:* ${name}\n📞 *Телефон:* ${phone}\n📧 *Email:* ${email || '—'}\n📍 *Адрес:* ${address || '—'}\n\n📦 *Товары:*\n${items.map((i: any) => `• ${i.name} ×${i.quantity} — ${(i.price * i.quantity).toLocaleString('ru-RU')} ₽`).join('\n')}\n\n💰 *Итого:* ${total.toLocaleString('ru-RU')} ₽`;

    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text, parse_mode: 'Markdown' }),
    });
  }

  return NextResponse.json({ success: true, order });
}
