// avatar huruf pertama user
export default function Avatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary"
    >
      {name[0]}
    </span>
  );
}
