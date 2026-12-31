import type { ReactNode } from "react";

type Props = { id: string; label: string; error?: string; optional?: boolean; children: ReactNode };

// label, isian, dan pesan error dalam satu tempat, id-nya sama dengan id isian.
export default function Field({ id, label, error, optional, children }: Props) {
  return (
    <div className="text-sm font-medium">
      <label htmlFor={id}>
        {label}{" "}
        {optional ? (
          <span className="font-normal text-gray-500">(opsional)</span>
        ) : (
          <span className="text-red-600">*</span>
        )}
      </label>
      {children}
      {error && <span className="mt-1 block font-normal text-red-600">{error}</span>}
    </div>
  );
}