import { getCvById, updateCv, deleteCv } from '@/lib/api';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const cv = await getCvById(Number(id));
    return NextResponse.json(cv);
  } catch {
    return NextResponse.json({ error: 'CV not found' }, { status: 404 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const cv = await updateCv(Number(id), body);
    return NextResponse.json(cv);
  } catch {
    return NextResponse.json({ error: 'Failed to update CV' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await deleteCv(Number(id));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete CV' }, { status: 500 });
  }
}
