import { useEffect, useRef } from "react";
import type { Task } from "@/lib/types";

type Props = { task: Task; onClose: () => void; onConfirm: () => void };

export default function DeleteDialog({ task, onClose, onConfirm }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => dialog.current?.showModal(), []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label="Hapus task"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl p-6 text-ink backdrop:bg-ink/40"
    >
      <h2 className="text-lg font-bold">Hapus task?</h2>
      <p className="mt-2 text-sm wrap-anywhere text-muted">
        <strong className="text-ink">{task.title}</strong> akan dihapus dan tidak bisa dikembalikan.
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <button className="button-text" onClick={() => dialog.current?.close()}>Batal</button>
        <button className="button bg-red-700 hover:bg-red-800" onClick={onConfirm}>Hapus</button>
      </div>
    </dialog>
  );
}
