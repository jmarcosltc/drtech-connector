import { NextResponse } from 'next/server';
import { executeQuery } from '@/firebird/query';

export async function POST(req: Request) {
  try {
    const config = await req.json();

    console.log('Received configuration:', config);

    if (!config.database || !config.user || !config.password) {
      return NextResponse.json({ error: 'Configuration is missing fields.' }, { status: 400 });
    }

    const result = await executeQuery('SELECT 1 FROM RDB$DATABASE', config);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
