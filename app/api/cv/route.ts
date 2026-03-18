import { createCv, getCvs } from '@/lib/api';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const cvs = await getCvs();
    return NextResponse.json(cvs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch CVs' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cv = await createCv(body);
    return NextResponse.json(cv);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create CV' }, { status: 500 });
  }
}
