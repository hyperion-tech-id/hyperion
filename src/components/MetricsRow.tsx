const METRICS = [
  { value: "0", label: "Data Pembeli Disimpan" },
  { value: "100%", label: "Presisi Nilai Rupiah" },
  { value: "5", label: "Tool MCP Aktif" },
  { value: "3 Hari", label: "Uji Coba Gratis" },
];

export function MetricsRow() {
  return (
    <section
      className="max-w-7xl mx-auto px-6 md:px-12 py-10 md:py-12 border-b border-[rgba(157,173,213,0.35)]"
      id="architecture"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {METRICS.map((item) => (
          <div key={item.label} className="flex flex-col gap-2">
            <span className="font-headline text-4xl md:text-5xl font-medium text-[#091834] tracking-[0.02em]">
              {item.value}
            </span>
            <span className="text-[11px] tracking-[0.16em] uppercase text-[#285699] font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
