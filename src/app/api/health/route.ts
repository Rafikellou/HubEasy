import { NextResponse } from 'next/server';

// Liveness check only: no environment, runtime or configuration details.
export function GET() {
    return NextResponse.json({ status: 'ok' });
}
