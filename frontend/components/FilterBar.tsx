interface FilterBarProps {
    statuses: string[];
    selectedStatus: string;
    onSelectStatus: (status: string) => void;
    onClearStatus: () => void;
}

const FilterBar = ({
    statuses,
    selectedStatus,
    onSelectStatus,
    onClearStatus,
}: FilterBarProps) => {
    return (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Quick status filters
            </div>

            <div className="flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={onClearStatus}
                    className={`rounded-md border px-4 py-2 text-sm font-medium transition ${
                        selectedStatus === ""
                            ? "border-blue-300 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                >
                    All
                </button>

                {statuses.map((status) => (
                    <button
                        key={status}
                        type="button"
                        onClick={() =>
                            onSelectStatus(
                                selectedStatus === status ? "" : status,
                            )
                        }
                        className={`rounded-md border px-4 py-2 text-sm font-medium transition ${
                            selectedStatus === status
                                ? "border-blue-300 bg-blue-50 text-blue-700"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                    >
                        {status}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default FilterBar;