import { publishCv } from '@/lib/api';
import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const cv = await publishCv(Number(id), body.isPublic);
    return NextResponse.json(cv);
  } catch {
    return NextResponse.json({ error: 'Failed to publish CV' }, { status: 500 });
  }
}
