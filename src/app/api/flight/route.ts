import { flightService } from '@/services/flightService';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query')?.toUpperCase();

    if (!query) {
        return NextResponse.json({ error: 'Flight number is required' }, { status: 400 });
    }

    const flight = await flightService.getFlightByNumber(query);

    if (flight) {
        return NextResponse.json(flight);
    } else {
        return NextResponse.json({ error: 'Flight not found' }, { status: 404 });
    }
}
