import { FlightData, AviationStackResponse, AviationStackFlight } from '@/types';

const AVIATIONSTACK_BASE_URL = 'https://api.aviationstack.com/v1';
const API_KEY = process.env.AVIATIONSTACK_API_KEY;

// Simple in-memory cache
interface CacheEntry {
    data: FlightData;
    timestamp: number;
}

const cache = new Map<string, CacheEntry>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Map AviationStack flight status to our FlightData status
 */
function mapFlightStatus(status: AviationStackFlight['flight_status']): FlightData['status'] {
    const statusMap: Record<AviationStackFlight['flight_status'], FlightData['status']> = {
        'scheduled': 'On Time',
        'active': 'Departed',
        'landed': 'Arrived',
        'cancelled': 'Cancelled',
        'incident': 'Delayed',
        'diverted': 'Delayed',
    };
    return statusMap[status] || 'On Time';
}

/**
 * Transform AviationStack flight data to our FlightData format
 */
function transformFlightData(flight: AviationStackFlight): FlightData {
    return {
        flightNumber: flight.flight.iata,
        airline: flight.airline.name,
        origin: `${flight.departure.airport} (${flight.departure.iata})`,
        destination: `${flight.arrival.airport} (${flight.arrival.iata})`,
        scheduledDeparture: flight.departure.scheduled,
        scheduledArrival: flight.arrival.scheduled,
        status: mapFlightStatus(flight.flight_status),
        gate: flight.arrival.gate,
        terminal: flight.arrival.terminal,
        estimatedArrival: flight.arrival.estimated,
        actualDeparture: flight.departure.actual,
        actualArrival: flight.arrival.actual,
        delay: flight.arrival.delay || flight.departure.delay,
        baggage: flight.arrival.baggage,
        aircraft: flight.aircraft?.icao24 || flight.aircraft?.registration,
        isRealData: true,
    };
}

/**
 * Get cached flight data if available and not expired
 */
function getCachedFlight(flightIata: string): FlightData | null {
    const cacheKey = `${flightIata}_${new Date().toISOString().split('T')[0]}`;
    const cached = cache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        console.log(`[AviationStack] Cache hit for ${flightIata}`);
        return cached.data;
    }

    return null;
}

/**
 * Cache flight data
 */
function cacheFlight(flightIata: string, data: FlightData): void {
    const cacheKey = `${flightIata}_${new Date().toISOString().split('T')[0]}`;
    cache.set(cacheKey, {
        data,
        timestamp: Date.now(),
    });
    console.log(`[AviationStack] Cached ${flightIata}`);
}

export const aviationStackService = {
    /**
     * Search for a flight by its IATA or ICAO code (e.g., "AA1004" or "GLO2022")
     */
    async getFlightByIata(flightCode: string): Promise<FlightData | null> {
        // Check cache first
        const cached = getCachedFlight(flightCode);
        if (cached) {
            return cached;
        }

        // Check if API key is configured
        if (!API_KEY) {
            console.warn('[AviationStack] API key not configured');
            return null;
        }

        try {
            // Try IATA code first
            let url = `${AVIATIONSTACK_BASE_URL}/flights?access_key=${API_KEY}&flight_iata=${flightCode}&limit=1`;

            console.log(`[AviationStack] Fetching flight ${flightCode} (trying IATA)...`);
            let response = await fetch(url);

            if (!response.ok) {
                if (response.status === 401) {
                    console.error('[AviationStack] Invalid API key');
                } else if (response.status === 429) {
                    console.error('[AviationStack] Rate limit reached');
                } else {
                    console.error(`[AviationStack] API error: ${response.status}`);
                }
                return null;
            }

            let data: AviationStackResponse = await response.json();

            // If not found with IATA, try ICAO
            if (!data.data || data.data.length === 0) {
                console.log(`[AviationStack] Not found with IATA, trying ICAO code...`);
                url = `${AVIATIONSTACK_BASE_URL}/flights?access_key=${API_KEY}&flight_icao=${flightCode}&limit=1`;

                response = await fetch(url);

                if (!response.ok) {
                    console.error(`[AviationStack] API error on ICAO search: ${response.status}`);
                    return null;
                }

                data = await response.json();
            }

            // Check if any flights were found
            if (!data.data || data.data.length === 0) {
                console.log(`[AviationStack] No flights found for ${flightCode}`);
                return null;
            }

            const flight = data.data[0];
            const flightData = transformFlightData(flight);

            // Cache the result
            cacheFlight(flightCode, flightData);

            console.log(`[AviationStack] Successfully fetched ${flightCode}`);
            return flightData;

        } catch (error) {
            console.error('[AviationStack] Network error:', error);
            return null;
        }
    },

    /**
     * Get recent flights (global)
     */
    async getRecentFlights(limit: number = 5): Promise<FlightData[]> {
        // Check if API key is configured
        if (!API_KEY) {
            console.warn('[AviationStack] API key not configured for recent flights');
            return [];
        }

        try {
            const url = `${AVIATIONSTACK_BASE_URL}/flights?access_key=${API_KEY}&limit=${limit}`;

            console.log(`[AviationStack] Fetching ${limit} recent flights...`);
            const response = await fetch(url);

            if (!response.ok) {
                console.error(`[AviationStack] API error: ${response.status}`);
                return [];
            }

            const data: AviationStackResponse = await response.json();

            if (!data.data || data.data.length === 0) {
                console.log('[AviationStack] No recent flights found');
                return [];
            }

            const flights = data.data.map(transformFlightData);
            console.log(`[AviationStack] Successfully fetched ${flights.length} recent flights`);

            return flights;

        } catch (error) {
            console.error('[AviationStack] Network error:', error);
            return [];
        }
    },

    /**
     * Clear the cache (useful for testing)
     */
    clearCache(): void {
        cache.clear();
        console.log('[AviationStack] Cache cleared');
    },
};
