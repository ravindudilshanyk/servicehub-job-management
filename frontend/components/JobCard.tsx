import Link from "next/link";
import { ArrowRight, Briefcase, MapPin, ShieldCheck } from "lucide-react";

interface JobCardProps {
    job: {
        _id: string;
        title: string;
        description: string;
        category?: string;
        location?: string;
        status: string;
    };
}

const JobCard = ({ job }: JobCardProps) => {
    const statusStyles: Record<string, string> = {
        Open: "border-emerald-200 bg-emerald-50 text-emerald-700",
        "In Progress": "border-amber-200 bg-amber-50 text-amber-700",
        Closed: "border-slate-200 bg-slate-100 text-slate-700",
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">

            <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                        <ShieldCheck size={12} />
                        {job.category || "General"}
                    </div>

                    <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                        {job.title}
                    </h2>
                </div>

                <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[job.status] || statusStyles.Open}`}
                >
                    {job.status}
                </span>
            </div>

            <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                {job.description}
            </p>

            <div className="mt-5 space-y-3 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                    <Briefcase size={16} className="text-blue-600" />
                    <span>{job.category || "Uncategorized"}</span>
                </p>

                <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-blue-600" />
                    <span>{job.location || "Location not set"}</span>
                </p>
            </div>

            <Link
                href={`/jobs/${job._id}`}
                className="mt-6 inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
                View details
                <ArrowRight size={16} />
            </Link>
        </div>
    );
};

export default JobCard;