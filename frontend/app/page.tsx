"use client";

import { useEffect, useMemo, useState } from "react";
import API from "@/services/api";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import FilterBar from "@/components/FilterBar";
import JobCard from "@/components/JobCard";

interface Job {
  _id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
}

const categories = [
  "Plumbing",
  "Electrical",
  "Painting",
  "Cleaning",
  "Carpentry",
  "Gardening",
];

const statuses = ["Open", "In Progress", "Closed"];

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("");

  useEffect(() => {
    let isMounted = true;

    API.get("/jobs")
      .then((res) => {
        if (isMounted) {
          setJobs(res.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredJobs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch =
        !query ||
        [job.title, job.description, job.category, job.location]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query));

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(job.category);

      const matchesStatus =
        !selectedStatus || job.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [jobs, searchTerm, selectedCategories, selectedStatus]);

  const activeFilterCount = selectedCategories.length + (selectedStatus ? 1 : 0);

  const toggleCategory = (category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedStatus("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        resultCount={filteredJobs.length}
        totalCount={jobs.length}
      />

      <main className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <Sidebar
          categories={categories}
          selectedCategories={selectedCategories}
          onToggleCategory={toggleCategory}
          onClearFilters={clearFilters}
        />

        <section className="flex-1 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-3">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                    ServiceHub
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    Service requests
                  </h1>
                </div>
                <p className="text-sm leading-6 text-slate-600 sm:text-base">
                  Search, filter, and manage requests with a simple classic layout.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">{jobs.length}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Showing</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">{filteredJobs.length}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Filters</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">{activeFilterCount}</p>
                </div>
              </div>
            </div>
          </div>

          <FilterBar
            statuses={statuses}
            selectedStatus={selectedStatus}
            onSelectStatus={setSelectedStatus}
            onClearStatus={() => setSelectedStatus("")}
          />

          {filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-8 py-16 text-center text-slate-600 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">
                No service requests match your filters.
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Try a broader search or clear the category and status filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}