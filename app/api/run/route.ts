import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const res = await fetch('https://api.onlinecompiler.io/api/run-code-sync/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ONLINECOMPILER_API_KEY!}`,
      },
      body: JSON.stringify({
        compiler: 'g++-15',
        code: body.code,
      }),
    });

    const data = await res.json();

    // Нормализуем ответ под формат { output }
    const output =
      data.output ??
      data.stdout ??
      data.result ??
      (data.error ? String(data.error) : '');

    return NextResponse.json({ output });
  } catch (e: any) {
    return NextResponse.json({ error: e.message, output: '' }, { status: 500 });
  }
}