export function CardHeading({ children }: { children: string }) {
  return (
    <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-navy">
      {children}
    </h3>
  );
}
