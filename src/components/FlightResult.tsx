import { FlightData } from "@/types";
import { ArrowRight, Plane } from "lucide-react";
import Link from "next/link";

interface FlightResultProps {
    data: FlightData;
}

export function FlightResult({ data }: FlightResultProps) {
    const getStatusColor = (status: FlightData["status"]) => {
        switch (status) {
            case "On Time":
                return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
            case "Delayed":
                return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
            case "Cancelled":
                return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
            case "Arrived":
            case "Departed":
                return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
            default:
                return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400";
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="w-full max-w-2xl bg-card border border-border rounded-3xl p-6 md:p-8 shadow-xl shadow-black/5 animate-in fade-in slide-in-from-bottom-4 duration-500 group relative">
            <Link
                href={`/flight/${data.flightNumber}`}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-muted/50 text-muted-foreground hover:text-primary transition-colors"
                title="More Details"
            >
                <ArrowRight className="w-5 h-5" />
            </Link>

            <div className="flex justify-between items-start mb-8 pr-12">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">{data.flightNumber}</h2>
                    <p className="text-muted-foreground font-medium">{data.airline}</p>
                </div>
                <div className="flex flex-col gap-2 items-end">
                    <div className={`px-4 py-1.5 rounded-full text-sm font-semibold ${getStatusColor(data.status)}`}>
                        {data.status}
                    </div>
                    {data.isRealData !== undefined && (
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${data.isRealData
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                            }`}>
                            {data.isRealData ? '✓ Real Data' : 'Demo Data'}
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8 relative">
                {/* Origin */}
                <div className="text-center md:text-left flex-1">
                    <p className="text-4xl font-bold mb-1">{data.origin.split('(')[1]?.replace(')', '') || 'ORG'}</p>
                    <p className="text-sm text-muted-foreground truncate max-w-[150px]">{data.origin}</p>
                    <div className="mt-2 text-lg font-medium">
                        {formatDate(data.scheduledDeparture)}
                    </div>
                </div>

                {/* Visual Path */}
                <div className="flex-1 flex flex-col items-center w-full">
                    <div className="w-full h-0.5 bg-border relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card p-2 rounded-full border border-border shadow-sm">
                            <Plane className="w-5 h-5 text-[#00d2ff] rotate-90" />
                        </div>
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground font-medium uppercase tracking-wider">Duration: --</p>
                </div>

                {/* Destination */}
                <div className="text-center md:text-right flex-1">
                    <p className="text-4xl font-bold mb-1">{data.destination.split('(')[1]?.replace(')', '') || 'DST'}</p>
                    <p className="text-sm text-muted-foreground truncate max-w-[150px] ml-auto">{data.destination}</p>
                    <div className="mt-2 text-lg font-medium">
                        {formatDate(data.estimatedArrival || data.scheduledArrival)}
                    </div>
                    {data.status === 'Delayed' && (
                        <p className="text-xs text-red-500 font-medium">Original: {formatDate(data.scheduledArrival)}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
                <div className="bg-muted/50 p-4 rounded-2xl text-center">
                    <p className="text-xs text-muted-foreground font-medium uppercase mb-1">Terminal</p>
                    <p className="text-xl font-bold">{data.terminal || "-"}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-2xl text-center">
                    <p className="text-xs text-muted-foreground font-medium uppercase mb-1">Gate</p>
                    <p className="text-xl font-bold">{data.gate || "-"}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-2xl text-center">
                    <p className="text-xs text-muted-foreground font-medium uppercase mb-1">Baggage</p>
                    <p className="text-xl font-bold">{data.baggage || "-"}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-2xl text-center">
                    <p className="text-xs text-muted-foreground font-medium uppercase mb-1">Aircraft</p>
                    <p className="text-sm font-semibold truncate">{data.aircraft || "-"}</p>
                </div>
            </div>

            {/* Additional info for real data */}
            {data.isRealData && (data.delay || data.actualDeparture || data.actualArrival) && (
                <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground font-medium uppercase mb-3">Real-Time Information</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {data.delay !== undefined && data.delay > 0 && (
                            <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-xl">
                                <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mb-1">Delay</p>
                                <p className="text-lg font-bold text-amber-700 dark:text-amber-300">{data.delay} min</p>
                            </div>
                        )}
                        {data.actualDeparture && (
                            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl">
                                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1">Actual Departure</p>
                                <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">{formatDate(data.actualDeparture)}</p>
                            </div>
                        )}
                        {data.actualArrival && (
                            <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-xl">
                                <p className="text-xs text-green-600 dark:text-green-400 font-medium mb-1">Actual Arrival</p>
                                <p className="text-sm font-semibold text-green-700 dark:text-green-300">{formatDate(data.actualArrival)}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
