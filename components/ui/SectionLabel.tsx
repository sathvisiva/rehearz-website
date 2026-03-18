export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#4A5068] mb-4">
      {children}
    </p>
  );
}
