"use client";

import { FlightResult } from "@/components/FlightResult";
import { SearchForm } from "@/components/SearchForm";
import { RecentFlights } from "@/components/RecentFlights";
import { FlightData } from "@/types";
import { useState, useEffect } from "react";

export default function Home() {
  const [data, setData] = useState<FlightData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recentFlights, setRecentFlights] = useState<FlightData[]>([]);

  // Fetch recent flights on mount
  useEffect(() => {
    const fetchRecentFlights = async () => {
      try {
        const res = await fetch('/api/flights/recent');
        if (res.ok) {
          const flights = await res.json();
          setRecentFlights(flights);
        }
      } catch (err) {
        console.error('Failed to fetch recent flights:', err);
      }
    };

    fetchRecentFlights();
  }, []);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch(`/api/flight?query=${query}`);
      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to fetch flight data");
      }

      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-12">
      <div className="text-center space-y-6 max-w-lg animate-in fade-in slide-in-from-top-8 duration-700">
        <div className="w-24 h-24 mx-auto mb-6 bg-[image:var(--brand-gradient)] rounded-3xl p-0.5 shadow-2xl shadow-blue-500/20">
          <div className="w-full h-full bg-background rounded-[22px] flex items-center justify-center overflow-hidden">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-sm">
          Flight<span className="text-transparent bg-clip-text bg-[image:var(--brand-gradient)]">Tracker</span>
        </h1>
        <p className="text-xl text-muted-foreground mx-auto max-w-sm">
          Real-time global flight status.
        </p>
      </div>

      <SearchForm onSearch={handleSearch} isLoading={loading} />

      {error && (
        <div className="text-red-500 bg-red-50 dark:bg-red-900/20 px-4 py-3 rounded-xl animate-in fade-in slide-in-from-bottom-2">
          {error}
        </div>
      )}

      {data && <FlightResult data={data} />}

      {!data && !loading && !error && (
        <>
          <div className="mt-8 grid grid-cols-2 gap-4 text-center opacity-30 text-sm">
            <div>Try "AA1004"</div>
            <div>Try "BA404"</div>
            <div>Try "DL999"</div>
            <div>Try "LA123"</div>
          </div>

          <RecentFlights flights={recentFlights} />
        </>
      )}
    </main>
  );
}
