"use client";

import { useState } from "react";

export interface JobFormValues {
    title: string;
    description: string;
    category: string;
    location: string;
    contactName: string;
    contactEmail: string;
    status?: string;
}

interface JobFormProps {
    title: string;
    description: string;
    submitLabel: string;
    onSubmit: (values: JobFormValues) => Promise<void> | void;
    initialValues?: Partial<JobFormValues>;
    showStatusField?: boolean;
    statusOptions?: string[];
}

const defaultValues: JobFormValues = {
    title: "",
    description: "",
    category: "",
    location: "",
    contactName: "",
    contactEmail: "",
    status: "Open",
};

const categories = [
    "Plumbing",
    "Electrical",
    "Painting",
    "Cleaning",
    "Carpentry",
    "Gardening",
];

const defaultStatusOptions = ["Open", "In Progress", "Closed"];

const JobForm = ({
    title,
    description,
    submitLabel,
    onSubmit,
    initialValues,
    showStatusField = false,
    statusOptions = defaultStatusOptions,
}: JobFormProps) => {
    const [formData, setFormData] = useState<JobFormValues>({
        ...defaultValues,
        ...initialValues,
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
        setFormData((current) => ({
            ...current,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await onSubmit(formData);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-6 sm:px-8">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Service request</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-6 px-6 py-8 sm:px-8">
                <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Title">
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Leaking pipe in the kitchen"
                            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            required
                        />
                    </Field>

                    <Field label="Category">
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="">Select category</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </Field>
                </div>

                <Field label="Description">
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Explain the request, timing, and any special instructions."
                        rows={5}
                        className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        required
                    />
                </Field>

                <div className="grid gap-4 md:grid-cols-3">
                    <Field label="Location">
                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="Colombo"
                            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </Field>

                    <Field label="Contact name">
                        <input
                            name="contactName"
                            value={formData.contactName}
                            onChange={handleChange}
                            placeholder="Alex Perera"
                            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </Field>

                    <Field label="Contact email">
                        <input
                            name="contactEmail"
                            value={formData.contactEmail}
                            onChange={handleChange}
                            placeholder="alex@example.com"
                            type="email"
                            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </Field>
                </div>

                {showStatusField ? (
                    <Field label="Status">
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        >
                            {statusOptions.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </Field>
                ) : null}

                <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {submitting ? "Saving..." : submitLabel}
                </button>
            </form>
        </section>
    );
};

interface FieldProps {
    label: string;
    children: React.ReactNode;
}

const Field = ({ label, children }: FieldProps) => (
    <label className="space-y-2 text-sm font-medium text-slate-700">
        <span className="block text-slate-700">{label}</span>
        {children}
    </label>
);

export default JobForm;