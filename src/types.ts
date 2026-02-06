export interface FlightData {
    flightNumber: string;
    airline: string;
    origin: string;
    destination: string;
    scheduledDeparture: string;
    scheduledArrival: string;
    status: 'On Time' | 'Delayed' | 'Departed' | 'Arrived' | 'Cancelled';
    gate?: string;
    terminal?: string;
    estimatedArrival?: string;
    // New fields from AviationStack API
    actualDeparture?: string;
    actualArrival?: string;
    delay?: number;
    baggage?: string;
    aircraft?: string;
    isRealData?: boolean;
}

// AviationStack API Response Types
export interface AviationStackFlight {
    flight_date: string;
    flight_status: 'scheduled' | 'active' | 'landed' | 'cancelled' | 'incident' | 'diverted';
    departure: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal?: string;
        gate?: string;
        delay?: number;
        scheduled: string;
        estimated?: string;
        actual?: string;
        estimated_runway?: string;
        actual_runway?: string;
    };
    arrival: {
        airport: string;
        timezone: string;
        iata: string;
        icao: string;
        terminal?: string;
        gate?: string;
        baggage?: string;
        delay?: number;
        scheduled: string;
        estimated?: string;
        actual?: string;
        estimated_runway?: string;
        actual_runway?: string;
    };
    airline: {
        name: string;
        iata: string;
        icao: string;
    };
    flight: {
        number: string;
        iata: string;
        icao: string;
        codeshared?: any;
    };
    aircraft?: {
        registration?: string;
        iata?: string;
        icao?: string;
        icao24?: string;
    };
    live?: {
        updated: string;
        latitude: number;
        longitude: number;
        altitude: number;
        direction: number;
        speed_horizontal: number;
        speed_vertical: number;
        is_ground: boolean;
    };
}

export interface AviationStackResponse {
    pagination: {
        limit: number;
        offset: number;
        count: number;
        total: number;
    };
    data: AviationStackFlight[];
}
