"use client";

import { Search, Loader2 } from "lucide-react";
import { useState } from "react";

interface SearchFormProps {
    onSearch: (query: string) => Promise<void>;
    isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
    const [query, setQuery] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-lg relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-accent transition-colors">
                <Search className="w-5 h-5" />
            </div>
            <input
                type="text"
                placeholder="Enter flight code (e.g., AA1004, LA8084)..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted/40 border-2 border-transparent focus:border-indigo-500/50 focus:bg-muted/60 shadow-lg shadow-black/5 text-lg outline-none transition-all placeholder:text-muted-foreground/50 text-foreground"
                value={query}
                onChange={(e) => setQuery(e.target.value.toUpperCase())}
                disabled={isLoading}
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
                <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-[image:var(--brand-gradient)] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/25"
                    disabled={isLoading || !query.trim()}
                >
                    {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <span className="sr-only">Search</span>
                    )}
                    {!isLoading && <span className="font-bold text-sm px-3">Track</span>}
                </button>
            </div>
        </form>
    );
}
