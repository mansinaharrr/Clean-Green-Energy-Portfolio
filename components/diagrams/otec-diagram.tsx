export default function OtecDiagram() {
  return (
    <svg viewBox="0 0 800 500" className="w-full h-auto">
      {/* Ocean background */}
      <defs>
        <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#0284c7", stopOpacity: 0.3 }} />
          <stop offset="100%" style={{ stopColor: "#0c4a6e", stopOpacity: 0.8 }} />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#oceanGradient)" />

      {/* Surface water */}
      <rect width="800" height="100" fill="#e0f2fe" />
      <path
        d="M 0 100 Q 50 90 100 100 T 200 100 T 300 100 T 400 100 T 500 100 T 600 100 T 700 100 T 800 100"
        stroke="#0284c7"
        strokeWidth="2"
        fill="none"
      />

      {/* Warm surface water intake */}
      <circle cx="100" cy="80" r="20" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
      <text x="100" y="85" textAnchor="middle" className="text-xs fill-white font-bold">
        25-30°C
      </text>
      <line x1="100" y1="100" x2="100" y2="150" stroke="#f59e0b" strokeWidth="3" />
      <text x="130" y="130" className="text-xs fill-foreground font-semibold">
        Warm Water
      </text>

      {/* Evaporator */}
      <rect x="50" y="150" width="100" height="80" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" rx="4" />
      <text x="100" y="180" textAnchor="middle" className="text-xs fill-white font-bold">
        Evaporator
      </text>
      <text x="100" y="200" textAnchor="middle" className="text-xs fill-white font-bold">
        (Ammonia)
      </text>

      {/* Vapor to turbine */}
      <line x1="150" y1="190" x2="220" y2="190" stroke="#ef4444" strokeWidth="3" />
      <text x="185" y="175" textAnchor="middle" className="text-xs fill-foreground font-semibold">
        Vapor
      </text>

      {/* Turbine */}
      <circle cx="280" cy="190" r="40" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <circle cx="280" cy="190" r="30" fill="none" stroke="#059669" strokeWidth="2" />
      <line x1="280" y1="160" x2="280" y2="220" stroke="#059669" strokeWidth="2" />
      <line x1="250" y1="190" x2="310" y2="190" stroke="#059669" strokeWidth="2" />
      <text x="280" y="200" textAnchor="middle" className="text-xs fill-white font-bold">
        Turbine
      </text>

      {/* Generator */}
      <rect x="240" y="240" width="80" height="60" fill="#f59e0b" stroke="#d97706" strokeWidth="2" rx="4" />
      <text x="280" y="275" textAnchor="middle" className="text-sm fill-white font-bold">
        Generator
      </text>

      {/* Connection */}
      <line x1="280" y1="230" x2="280" y2="240" stroke="#666" strokeWidth="2" />

      {/* Electricity output */}
      <line x1="320" y1="270" x2="380" y2="270" stroke="#666" strokeWidth="2" />
      <rect x="380" y="250" width="100" height="40" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="2" rx="4" />
      <text x="430" y="275" textAnchor="middle" className="text-sm fill-white font-bold">
        Electricity
      </text>

      {/* Condenser */}
      <rect x="50" y="280" width="100" height="80" fill="#06b6d4" stroke="#0891b2" strokeWidth="2" rx="4" />
      <text x="100" y="310" textAnchor="middle" className="text-xs fill-white font-bold">
        Condenser
      </text>
      <text x="100" y="330" textAnchor="middle" className="text-xs fill-white font-bold">
        (Ammonia)
      </text>

      {/* Liquid back to evaporator */}
      <line x1="100" y1="280" x2="100" y2="230" stroke="#3b82f6" strokeWidth="3" />
      <text x="70" y="255" className="text-xs fill-foreground font-semibold">
        Liquid
      </text>

      {/* Cold deep water intake */}
      <circle cx="600" cy="420" r="20" fill="#0c4a6e" stroke="#082f49" strokeWidth="2" />
      <text x="600" y="425" textAnchor="middle" className="text-xs fill-white font-bold">
        4-5°C
      </text>
      <line x1="600" y1="400" x2="600" y2="360" stroke="#0c4a6e" strokeWidth="3" />
      <text x="630" y="380" className="text-xs fill-foreground font-semibold">
        Cold Water
      </text>

      {/* Cold water to condenser */}
      <line x1="600" y1="360" x2="150" y2="320" stroke="#0c4a6e" strokeWidth="3" />

      {/* Desalination unit */}
      <rect x="500" y="300" width="120" height="80" fill="#06b6d4" stroke="#0891b2" strokeWidth="2" rx="4" />
      <text x="560" y="330" textAnchor="middle" className="text-xs fill-white font-bold">
        Desalination
      </text>
      <text x="560" y="350" textAnchor="middle" className="text-xs fill-white font-bold">
        (Reverse Osmosis)
      </text>

      {/* Fresh water output */}
      <line x1="560" y1="380" x2="560" y2="430" stroke="#3b82f6" strokeWidth="3" />
      <rect x="520" y="430" width="80" height="40" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" rx="4" />
      <text x="560" y="455" textAnchor="middle" className="text-sm fill-white font-bold">
        Fresh Water
      </text>

      {/* Title */}
      <text x="400" y="30" textAnchor="middle" className="text-lg fill-foreground font-bold">
        Ocean Thermal Energy Conversion (OTEC) System
      </text>

      {/* Legend */}
      <text x="50" y="480" className="text-xs fill-foreground font-semibold">
        Temperature Difference: 20-25°C | Output: 1 MW Electricity + 1000-2000 m³ Fresh Water/day
      </text>
    </svg>
  )
}
