"use client";

import { FlightData } from "@/types";
import { Plane, MapPin } from "lucide-react";
import Link from "next/link";

interface RecentFlightsProps {
    flights: FlightData[];
}

export function RecentFlights({ flights }: RecentFlightsProps) {
    const getStatusColor = (status: FlightData["status"]) => {
        switch (status) {
            case "On Time":
                return "bg-green-500";
            case "Delayed":
                return "bg-amber-500";
            case "Cancelled":
                return "bg-red-500";
            case "Arrived":
            case "Departed":
                return "bg-blue-500";
            default:
                return "bg-gray-500";
        }
    };

    const formatTime = (dateString: string) => {
        return new Date(dateString).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    if (flights.length === 0) {
        return null;
    }

    return (
        <div className="w-full max-w-4xl mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <div className="flex items-center gap-3 mb-6">
                <Plane className="w-5 h-5 text-[#00d2ff]" />
                <h2 className="text-2xl font-bold">Recent Flights</h2>
            </div>

            <div className="grid gap-3">
                {flights.map((flight, index) => (
                    <Link
                        key={`${flight.flightNumber}-${index}`}
                        href={`/flight/${flight.flightNumber}`}
                        className="group bg-card border border-border rounded-2xl p-4 hover:border-indigo-500/50 transition-all hover:shadow-lg hover:shadow-indigo-500/10"
                    >
                        <div className="flex items-center justify-between gap-4">
                            {/* Flight Info */}
                            <div className="flex items-center gap-4 flex-1">
                                <div className="flex flex-col items-center justify-center min-w-[80px]">
                                    <span className="text-lg font-bold">{flight.flightNumber}</span>
                                    <span className="text-xs text-muted-foreground truncate max-w-[80px]">
                                        {flight.airline}
                                    </span>
                                </div>

                                {/* Route */}
                                <div className="flex items-center gap-3 flex-1">
                                    <div className="text-center">
                                        <p className="text-xl font-bold">
                                            {flight.origin.split('(')[1]?.replace(')', '') || 'ORG'}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatTime(flight.scheduledDeparture)}
                                        </p>
                                    </div>

                                    <div className="flex-1 flex items-center justify-center">
                                        <div className="h-0.5 w-full bg-border relative">
                                            <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-[#00d2ff] rotate-90" />
                                        </div>
                                    </div>

                                    <div className="text-center">
                                        <p className="text-xl font-bold">
                                            {flight.destination.split('(')[1]?.replace(')', '') || 'DST'}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {formatTime(flight.scheduledArrival)}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${getStatusColor(flight.status)}`} />
                                <span className="text-sm font-medium min-w-[80px] text-right">
                                    {flight.status}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
