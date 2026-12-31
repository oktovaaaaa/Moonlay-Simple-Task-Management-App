import { RotateCcw, Search } from "lucide-react";
import { deadlineOptions, defaultFilters, sortOptions, type Filters } from "@/lib/filters";
import { statuses } from "@/lib/types";

type Props = { filters: Filters; onChange: (filters: Filters) => void };

const statusOptions = [{ value: "all", label: "Semua status" }, ...statuses];

export default function TaskFilters({ filters, onChange }: Props) {
  const change = (name: keyof Filters, value: string) => onChange({ ...filters, [name]: value });

  return (
    <div className="grid grid-cols-2 items-end gap-3 px-4 pt-4 text-sm sm:flex sm:flex-wrap sm:items-center sm:gap-x-4 sm:px-6">
      <label className="relative col-span-2 grow basis-52">
        <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
        <input
          type="search"
          aria-label="Cari task"
          placeholder="Cari judul atau deskripsi"
          className="input mt-0 pl-9"
          value={filters.search}
          onChange={(event) => change("search", event.target.value)}
        />
      </label>
      <Select label="Status" value={filters.status} options={statusOptions} onChange={(value) => change("status", value)} />
      <Select label="Deadline" value={filters.deadline} options={deadlineOptions} onChange={(value) => change("deadline", value)} />
      <Select label="Urutkan" value={filters.sort} options={sortOptions} onChange={(value) => change("sort", value)} />
      <button className="button-text text-muted" onClick={() => onChange(defaultFilters)}>
        <RotateCcw size={16} /> Reset
      </button>
    </div>
  );
}

type SelectProps = {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

function Select({ label, value, options, onChange }: SelectProps) {
  return (
    <label className="font-medium text-muted sm:flex sm:items-center sm:gap-2">
      {label}
      <select
        className="input px-2 text-ink sm:mt-0 sm:w-auto"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
