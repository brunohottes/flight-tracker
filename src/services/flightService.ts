import { FlightData } from '@/types';
import { aviationStackService } from './aviationStackService';

const FLIGHTS: FlightData[] = [
    {
        flightNumber: 'AA123',
        airline: 'American Airlines',
        origin: 'New York (JFK)',
        destination: 'London (LHR)',
        scheduledDeparture: '2023-11-20T18:00:00Z',
        scheduledArrival: '2023-11-21T06:00:00Z',
        status: 'On Time',
        gate: 'B12',
        terminal: '8',
        isRealData: false,
    },
    {
        flightNumber: 'BA404',
        airline: 'British Airways',
        origin: 'London (LHR)',
        destination: 'Paris (CDG)',
        scheduledDeparture: '2023-11-20T14:30:00Z',
        scheduledArrival: '2023-11-20T16:45:00Z',
        status: 'Arrived',
        gate: 'A5',
        terminal: '5',
        isRealData: false,
    },
    {
        flightNumber: 'DL999',
        airline: 'Delta',
        origin: 'Atlanta (ATL)',
        destination: 'Tokyo (HND)',
        scheduledDeparture: '2023-11-20T10:00:00Z',
        scheduledArrival: '2023-11-21T14:00:00Z',
        status: 'Delayed',
        estimatedArrival: '2023-11-21T16:30:00Z',
        gate: 'E10',
        terminal: 'I',
        isRealData: false,
    },
    {
        flightNumber: 'LA123',
        airline: 'LATAM',
        origin: 'São Paulo (GRU)',
        destination: 'Miami (MIA)',
        scheduledDeparture: '2023-11-20T23:00:00Z',
        scheduledArrival: '2023-11-21T05:30:00Z',
        status: 'On Time',
        gate: '305',
        terminal: '3',
        isRealData: false,
    }
];

/**
 * Get flight from mock data
 */
function getMockFlight(flightNumber: string): FlightData | null {
    const flight = FLIGHTS.find((f) => f.flightNumber === flightNumber);

    if (flight) {
        return flight;
    }

    // If not found, generate a random one for demo purposes if it looks like a flight number (2 letters + numbers)
    if (/^[A-Z]{2}\d{3,4}$/.test(flightNumber)) {
        const randomStatus = ['On Time', 'Delayed', 'Arrived'][Math.floor(Math.random() * 3)] as FlightData['status'];
        return {
            flightNumber: flightNumber,
            airline: 'Unknown Airline',
            origin: 'Unknown (UNK)',
            destination: 'Unknown (UNK)',
            scheduledDeparture: new Date().toISOString(),
            scheduledArrival: new Date(Date.now() + 3600000 * 4).toISOString(),
            status: randomStatus,
            gate: 'X99',
            terminal: '1',
            isRealData: false,
        };
    }

    return null;
}

export const flightService = {
    async getFlightByNumber(flightNumber: string): Promise<FlightData | null> {
        // Simulate network latency for UI testing
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Try to get real data from AviationStack API first
        try {
            const realFlight = await aviationStackService.getFlightByIata(flightNumber);

            if (realFlight) {
                console.log(`[FlightService] Returning real data for ${flightNumber}`);
                return realFlight;
            }
        } catch (error) {
            console.error('[FlightService] Error fetching from AviationStack:', error);
        }

        // Fallback to mock data
        console.log(`[FlightService] Falling back to mock data for ${flightNumber}`);
        return getMockFlight(flightNumber);
    }
};
