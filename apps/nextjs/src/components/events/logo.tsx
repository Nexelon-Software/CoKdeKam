export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="font-bold text-primary">Čo?</span>{" "}
      <span className="font-bold">Kde?</span>{" "}
      <span className="font-bold text-primary">Kam?</span>
    </span>
  );
}

