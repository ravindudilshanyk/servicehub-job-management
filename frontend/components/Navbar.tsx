"use client";

import Link from "next/link";
import { Plus, Search } from "lucide-react";

interface NavbarProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    resultCount: number;
    totalCount: number;
}

const Navbar = ({
    searchTerm,
    setSearchTerm,
    resultCount,
    totalCount,
}: NavbarProps) => {
    return (
        <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                            ServiceHub
                        </p>
                        <h1 className="text-xl font-semibold text-slate-900">
                            Home service dashboard
                        </h1>
                    </div>

                    <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 lg:hidden">
                        {resultCount}/{totalCount}
                    </div>
                </div>

                <div className="flex flex-1 flex-col gap-3 lg:max-w-3xl lg:flex-row lg:items-center lg:justify-end">
                    <div className="flex w-full items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 lg:max-w-xl">
                        <Search className="shrink-0 text-slate-500" size={18} />

                        <input
                            type="text"
                            placeholder="Search by title, location, category..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-500 outline-none"
                        />
                    </div>

                    <div className="flex items-center gap-3 text-white">
                        <Link
                            href="/jobs/new"
                            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            <Plus size={16} />
                            Post request
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;