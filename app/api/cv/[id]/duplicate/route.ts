import { duplicateCv } from '@/lib/api';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const cv = await duplicateCv(Number(id));
    return NextResponse.json(cv);
  } catch {
    return NextResponse.json({ error: 'Failed to duplicate CV' }, { status: 500 });
  }
}
