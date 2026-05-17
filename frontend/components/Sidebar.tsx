interface SidebarProps {
    categories: string[];
    selectedCategories: string[];
    onToggleCategory: (category: string) => void;
    onClearFilters: () => void;
}

const Sidebar = ({
    categories,
    selectedCategories,
    onToggleCategory,
    onClearFilters,
}: SidebarProps) => {
    return (
        <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Refine results</p>
                        <h2 className="mt-1 text-lg font-semibold text-slate-900">Categories</h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClearFilters}
                        className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                    >
                        Reset
                    </button>
                </div>

                <div className="mt-6 space-y-3">
                    {categories.map((category) => {
                        const active = selectedCategories.includes(category);

                        return (
                            <button
                                key={category}
                                type="button"
                                onClick={() => onToggleCategory(category)}
                                className={`flex w-full items-center justify-between rounded-md border px-4 py-3 text-left transition ${
                                    active
                                        ? "border-blue-300 bg-blue-50 text-blue-700"
                                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                }`}
                            >
                                <span>{category}</span>
                                <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-blue-600" : "bg-slate-300"}`} />
                            </button>
                        );
                    })}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;