"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import API from "@/services/api";
import { ArrowLeft, Mail, MapPin, Pencil, Trash2, User } from "lucide-react";
import Navbar from "@/components/Navbar";

interface Job {
  _id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  contactName: string;
  contactEmail: string;
  status: string;
}

export default function JobDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [job, setJob] = useState<Job | null>(null);
  const [selectedStatus, setSelectedStatus] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await API.get(`/jobs/${params.id}`);
        setJob(res.data);
        setSelectedStatus(res.data.status);
      } catch (error) {
        console.log(error);
      }
    };

    if (params.id) {
      fetchJob();
    }
  }, [params.id]);

  const updateStatus = async () => {
    try {
      const res = await API.put(`/jobs/${params.id}`, {
        ...job,
        status: selectedStatus,
      });

      setJob(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteJob = async () => {
    try {
      await API.delete(`/jobs/${params.id}`);
      router.push("/");
    } catch (error) {
      console.log(error);
    }
  };

  if (!job) {
    return <div className="min-h-screen bg-slate-50 p-10 text-center text-slate-600">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <button
              onClick={() => router.push("/")}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
            >
              <ArrowLeft size={16} />
              Back to requests
            </button>

            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              {job.title}
            </h1>
            <p className="text-sm text-slate-500">{job.category || "General"}</p>
          </div>


        </div>

        <p className="mt-5 text-slate-700 leading-7">{job.description}</p>

        <div className="mt-6 space-y-3 text-slate-700">
          <p className="flex items-center gap-2">
            <MapPin size={18} className="text-blue-600" />
            {job.location}
          </p>

          <p className="flex items-center gap-2">
            <User size={18} className="text-blue-600" />
            {job.contactName}
          </p>

          <p className="flex items-center gap-2">
            <Mail size={18} className="text-blue-600" />
            {job.contactEmail}
          </p>
        </div>

        {/* Status */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <label className="mb-2 block font-semibold text-slate-900">
            Update Status
          </label>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Closed</option>
          </select>

          <button
            onClick={updateStatus}
            className="mt-4 inline-flex items-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Save Status
          </button>
        </div>

        <div className="flex w-full justify-between gap-4 align-center">
          <button
            onClick={deleteJob}
            className="inline-flex items-center gap-2 rounded-md border border-rose-300 bg-rose-50 px-6 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <Trash2 size={16} />
            Delete Request
          </button>
          <button
            onClick={() => router.push(`/jobs/edit/${job._id}`)}
            className="inline-flex items-center gap-2 rounded-md border border-blue-700 bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Pencil size={16} />
            Edit request
          </button>
        </div>
      </div>
    </div>
  );
}