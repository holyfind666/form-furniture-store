import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const items = await prisma.cartItem.findMany();
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const { productId, quantity } = await request.json();
  const item = await prisma.cartItem.create({ data: { productId, quantity } });
  return NextResponse.json(item);
}

export async function DELETE(request: NextRequest) {
  const { id } = await request.json();
  await prisma.cartItem.delete({ where: { id } });
  return NextResponse.json({ success: true });
}