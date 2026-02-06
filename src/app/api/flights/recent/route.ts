import { aviationStackService } from '@/services/aviationStackService';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const flights = await aviationStackService.getRecentFlights(5);

        if (flights.length === 0) {
            return NextResponse.json({ error: 'No recent flights available' }, { status: 404 });
        }

        return NextResponse.json(flights);
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || 'Failed to fetch recent flights' },
            { status: 500 }
        );
    }
}
