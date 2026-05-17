"use client";

import { useRouter } from "next/navigation";
import API from "@/services/api";
import JobForm, { JobFormValues } from "@/components/JobForm";

export default function NewJobPage() {
    const router = useRouter();

    const handleSubmit = async (
        values: JobFormValues,
    ) => {
        try {
            await API.post("/jobs", values);
            router.push("/");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
                <JobForm
                    title="Post service request"
                    description="Create a new request and route it to the right service category."
                    submitLabel="Submit request"
                    onSubmit={handleSubmit}
                />
            </div>
        </div>
    );
}