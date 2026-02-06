import { flightService } from "@/services/flightService";
import { ArrowLeft, Calendar, Clock, MapPin, Plane } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface FlightPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function FlightPage(props: FlightPageProps) {
    const params = await props.params;
    const flight = await flightService.getFlightByNumber(params.id);

    if (!flight) {
        notFound();
    }

    const getStatusColor = (status: string) => {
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

    const formatFullDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-6">
            <div className="w-full max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-700">
                <Link
                    href="/"
                    className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6 group"
                >
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Search
                </Link>

                <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl shadow-black/5">
                    {/* Header */}
                    <div className="p-8 border-b border-border bg-muted/20">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-3xl font-black tracking-tight">{flight.flightNumber}</span>
                                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${getStatusColor(flight.status)}`}>
                                        {flight.status}
                                    </span>
                                </div>
                                <p className="text-xl text-muted-foreground font-medium">{flight.airline}</p>
                            </div>
                            <div className="bg-background p-3 rounded-2xl border border-border shadow-sm">
                                <Plane className="w-8 h-8 text-indigo-500" />
                            </div>
                        </div>
                    </div>

                    {/* Main Route Info */}
                    <div className="p-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative">
                            {/* Origin */}
                            <div className="text-center md:text-left flex-1 min-w-0">
                                <p className="text-5xl font-black mb-1 tracking-tight">{flight.origin.split('(')[1]?.replace(')', '') || 'ORG'}</p>
                                <p className="text-lg text-muted-foreground font-medium truncate">{flight.origin}</p>
                                <div className="mt-4 inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 px-4 py-2 rounded-xl text-indigo-700 dark:text-indigo-300">
                                    <Clock className="w-4 h-4" />
                                    <span className="font-bold font-mono text-lg">{formatDate(flight.scheduledDeparture)}</span>
                                </div>
                            </div>

                            {/* Path Visual */}
                            <div className="flex-1 flex flex-col items-center w-full px-4">
                                <div className="w-full h-0.5 bg-border relative">
                                    <div className="absolute top-1/2 left-0 w-2 h-2 rounded-full bg-indigo-300 -translate-y-1/2"></div>
                                    <div className="absolute top-1/2 right-0 w-2 h-2 rounded-full bg-indigo-300 -translate-y-1/2"></div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card p-3 rounded-full border border-border shadow-sm">
                                        <Plane className="w-6 h-6 text-[#00d2ff] rotate-90" />
                                    </div>
                                </div>
                                <p className="mt-6 text-xs text-muted-foreground font-bold uppercase tracking-widest">Duration: --</p>
                            </div>

                            {/* Destination */}
                            <div className="text-center md:text-right flex-1 min-w-0">
                                <p className="text-5xl font-black mb-1 tracking-tight">{flight.destination.split('(')[1]?.replace(')', '') || 'DST'}</p>
                                <p className="text-lg text-muted-foreground font-medium truncate">{flight.destination}</p>
                                <div className="mt-4 inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 px-4 py-2 rounded-xl text-indigo-700 dark:text-indigo-300">
                                    <Clock className="w-4 h-4" />
                                    <span className="font-bold font-mono text-lg">{formatDate(flight.estimatedArrival || flight.scheduledArrival)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Grid */}
                    <div className="bg-muted/30 p-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border">
                        <div className="bg-card p-6 rounded-2xl border border-border flex items-start gap-4 hover:shadow-md transition-shadow">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider mb-1">Gate & Terminal</p>
                                <div className="flex items-baseline gap-2">
                                    <p className="text-2xl font-bold">Gate {flight.gate || "TBD"}</p>
                                    <span className="text-muted-foreground">•</span>
                                    <p className="text-lg font-medium">Terminal {flight.terminal || "TBD"}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-card p-6 rounded-2xl border border-border flex items-start gap-4 hover:shadow-md transition-shadow">
                            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider mb-1">Date</p>
                                <p className="text-2xl font-bold">{formatFullDate(flight.scheduledDeparture)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
