"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import API from "@/services/api";
import JobForm, { JobFormValues } from "@/components/JobForm";

interface Job extends JobFormValues {
    _id: string;
}

export default function EditJobPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const [job, setJob] = useState<Job | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await API.get(`/jobs/${params.id}`);
                setJob(res.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchJob();
        }
    }, [params.id]);

    const handleSubmit = async (values: JobFormValues) => {
        try {
            const res = await API.put(`/jobs/${params.id}`, values);
            setJob(res.data);
            router.push(`/jobs/${params.id}`);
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

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 px-4 py-16 text-center text-slate-600">
                Loading editor...
            </div>
        );
    }

    if (!job) {
        return (
            <div className="min-h-screen bg-slate-50 px-4 py-16 text-center text-slate-600">
                Request not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl space-y-6">
                <JobForm
                    title="Edit service request"
                    description="Update the request details and change its progress state."
                    submitLabel="Save changes"
                    onSubmit={handleSubmit}
                    initialValues={job}
                    showStatusField
                />

                <div className="flex justify-end w-full">
                    <button
                        type="button"
                        onClick={deleteJob}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-rose-300 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                    >
                        <Trash2 size={16} />
                        Delete request
                    </button>
                </div>
            </div>
        </div>
    );
}