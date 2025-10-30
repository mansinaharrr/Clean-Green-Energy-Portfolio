export default function BiomassDiagram() {
  return (
    <svg viewBox="0 0 800 450" className="w-full h-auto">
      {/* Background */}
      <rect width="800" height="450" fill="#f0fdf4" />

      {/* Cattle */}
      <circle cx="80" cy="100" r="30" fill="#92400e" stroke="#78350f" strokeWidth="2" />
      <text x="80" y="105" textAnchor="middle" className="text-xs fill-white font-bold">
        100
      </text>
      <text x="80" y="160" textAnchor="middle" className="text-sm fill-foreground font-semibold">
        Cattle
      </text>

      {/* Arrow */}
      <line x1="130" y1="100" x2="180" y2="100" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead)" />

      {/* Manure collection */}
      <rect x="180" y="70" width="80" height="60" fill="#ca8a04" stroke="#b45309" strokeWidth="2" rx="4" />
      <text x="220" y="105" textAnchor="middle" className="text-xs fill-white font-bold">
        Manure
      </text>
      <text x="220" y="120" textAnchor="middle" className="text-xs fill-white font-bold">
        Collection
      </text>

      {/* Arrow */}
      <line x1="260" y1="100" x2="310" y2="100" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead)" />

      {/* Anaerobic Digester */}
      <circle cx="380" cy="100" r="50" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <text x="380" y="95" textAnchor="middle" className="text-xs fill-white font-bold">
        Anaerobic
      </text>
      <text x="380" y="110" textAnchor="middle" className="text-xs fill-white font-bold">
        Digester
      </text>

      {/* Biogas output */}
      <line x1="430" y1="100" x2="480" y2="100" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead)" />

      {/* Biogas storage */}
      <rect x="480" y="70" width="80" height="60" fill="#06b6d4" stroke="#0891b2" strokeWidth="2" rx="4" />
      <text x="520" y="105" textAnchor="middle" className="text-xs fill-white font-bold">
        Biogas
      </text>
      <text x="520" y="120" textAnchor="middle" className="text-xs fill-white font-bold">
        Storage
      </text>

      {/* Arrow to generator */}
      <line x1="560" y1="100" x2="610" y2="100" stroke="#16a34a" strokeWidth="3" markerEnd="url(#arrowhead)" />

      {/* CHP Generator */}
      <rect x="610" y="70" width="80" height="60" fill="#f59e0b" stroke="#d97706" strokeWidth="2" rx="4" />
      <text x="650" y="95" textAnchor="middle" className="text-xs fill-white font-bold">
        CHP
      </text>
      <text x="650" y="110" textAnchor="middle" className="text-xs fill-white font-bold">
        Generator
      </text>

      {/* Electricity output */}
      <line x1="650" y1="130" x2="650" y2="180" stroke="#666" strokeWidth="2" />
      <rect x="600" y="180" width="100" height="50" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="2" rx="4" />
      <text x="650" y="210" textAnchor="middle" className="text-sm fill-white font-bold">
        Electricity
      </text>

      {/* Heat output */}
      <line x1="690" y1="100" x2="740" y2="100" stroke="#666" strokeWidth="2" />
      <rect x="740" y="80" width="50" height="40" fill="#ef4444" stroke="#dc2626" strokeWidth="2" rx="4" />
      <text x="765" y="105" textAnchor="middle" className="text-xs fill-white font-bold">
        Heat
      </text>

      {/* Digestate output */}
      <line x1="380" y1="150" x2="380" y2="200" stroke="#666" strokeWidth="2" />
      <rect x="330" y="200" width="100" height="50" fill="#8b7355" stroke="#6b5344" strokeWidth="2" rx="4" />
      <text x="380" y="230" textAnchor="middle" className="text-sm fill-white font-bold">
        Fertilizer
      </text>

      {/* Defs for arrow marker */}
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#16a34a" />
        </marker>
      </defs>

      {/* Title */}
      <text x="400" y="30" textAnchor="middle" className="text-lg fill-foreground font-bold">
        Biomass Biogas System (100 Cattle Dairy Farm)
      </text>

      {/* Legend */}
      <text x="50" y="320" className="text-sm fill-foreground font-semibold">
        Daily Output:
      </text>
      <text x="50" y="345" className="text-xs fill-foreground">
        • Electricity: 50-100 kW
      </text>
      <text x="50" y="365" className="text-xs fill-foreground">
        • Heat: 100-150 kW
      </text>
      <text x="50" y="385" className="text-xs fill-foreground">
        • Fertilizer: 2-3 tons
      </text>

      <text x="450" y="320" className="text-sm fill-foreground font-semibold">
        Process Duration:
      </text>
      <text x="450" y="345" className="text-xs fill-foreground">
        • Digestion: 20-30 days
      </text>
      <text x="450" y="365" className="text-xs fill-foreground">
        • Temperature: 35-40°C
      </text>
      <text x="450" y="385" className="text-xs fill-foreground">
        • Efficiency: 70-80%
      </text>
    </svg>
  )
}
