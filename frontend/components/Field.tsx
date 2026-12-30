import type { ReactNode } from "react";

type Props = { label: string; error?: string; optional?: boolean; children: ReactNode };

// label, isian, dan pesan error dalam satu tempat.
export default function Field({ label, error, optional, children }: Props) {
  return (
    <label className="block text-sm font-medium">
      {label}{" "}
      {optional ? (
        <span className="font-normal text-gray-500">(opsional)</span>
      ) : (
        <span className="text-red-600">*</span>
      )}
      {children}
      {error && <span className="mt-1 block font-normal text-red-600">{error}</span>}
    </label>
  );
}