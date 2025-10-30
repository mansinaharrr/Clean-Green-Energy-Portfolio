export default function TidalDiagram() {
  return (
    <svg viewBox="0 0 800 400" className="w-full h-auto">
      {/* Ocean background */}
      <rect width="800" height="400" fill="#e0f2fe" />

      {/* Water waves */}
      <path
        d="M 0 80 Q 50 60 100 80 T 200 80 T 300 80 T 400 80 T 500 80 T 600 80 T 700 80 T 800 80"
        stroke="#0284c7"
        strokeWidth="2"
        fill="none"
      />

      {/* Tidal flow arrows */}
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
          <polygon points="0 0, 10 3, 0 6" fill="#0284c7" />
        </marker>
      </defs>

      {/* Incoming tide */}
      <line x1="100" y1="150" x2="150" y2="150" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arrowhead)" />
      <text x="125" y="175" textAnchor="middle" className="text-sm fill-foreground font-semibold">
        Incoming Tide
      </text>

      {/* Turbine */}
      <circle cx="400" cy="200" r="40" fill="#10b981" stroke="#059669" strokeWidth="2" />
      <circle cx="400" cy="200" r="30" fill="none" stroke="#059669" strokeWidth="2" />
      <line x1="400" y1="170" x2="400" y2="230" stroke="#059669" strokeWidth="2" />
      <line x1="370" y1="200" x2="430" y2="200" stroke="#059669" strokeWidth="2" />
      <text x="400" y="210" textAnchor="middle" className="text-xs fill-white font-bold">
        Turbine
      </text>

      {/* Outgoing tide */}
      <line x1="650" y1="150" x2="700" y2="150" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arrowhead)" />
      <text x="675" y="175" textAnchor="middle" className="text-sm fill-foreground font-semibold">
        Outgoing Tide
      </text>

      {/* Generator */}
      <rect x="350" y="280" width="100" height="60" fill="#f59e0b" stroke="#d97706" strokeWidth="2" rx="4" />
      <text x="400" y="315" textAnchor="middle" className="text-sm fill-white font-bold">
        Generator
      </text>

      {/* Connection line */}
      <line x1="400" y1="240" x2="400" y2="280" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />

      {/* Power output */}
      <rect x="500" y="290" width="120" height="50" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="2" rx="4" />
      <text x="560" y="320" textAnchor="middle" className="text-sm fill-white font-bold">
        Electricity Output
      </text>

      {/* Connection to output */}
      <line x1="450" y1="310" x2="500" y2="310" stroke="#666" strokeWidth="2" />

      {/* Title */}
      <text x="400" y="30" textAnchor="middle" className="text-lg fill-foreground font-bold">
        Tidal Power Plant System
      </text>
    </svg>
  )
}
