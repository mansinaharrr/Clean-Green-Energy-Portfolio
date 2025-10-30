interface BlockDiagramProps {
  type: "tidal" | "biomass" | "otec"
}

export function BlockDiagram({ type }: BlockDiagramProps) {
  if (type === "tidal") {
    return (
      <div className="w-full bg-background border border-border rounded-lg p-8">
        <div className="flex flex-col items-center gap-6">
          {/* Ocean */}
          <div className="w-full h-24 bg-gradient-to-b from-blue-200 to-blue-400 rounded-lg flex items-center justify-center relative">
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-2xl">≈ ≈ ≈</div>
            <p className="text-sm font-semibold text-blue-900">Ocean Tides</p>
          </div>

          {/* Arrow Down */}
          <div className="text-2xl text-accent">↓</div>

          {/* Turbine */}
          <div className="w-full bg-accent/10 border-2 border-accent rounded-lg p-4 flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-foreground">Underwater Turbines</p>
              <p className="text-xs text-foreground/60 mt-1">Water Flow Rotation</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="text-2xl text-accent">↓</div>

          {/* Generator */}
          <div className="w-full bg-accent/10 border-2 border-accent rounded-lg p-4 flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-foreground">Generator</p>
              <p className="text-xs text-foreground/60 mt-1">Mechanical to Electrical</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="text-2xl text-accent">↓</div>

          {/* Output */}
          <div className="w-full bg-green-100 border-2 border-green-500 rounded-lg p-4 flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-green-900">Electricity Output</p>
              <p className="text-xs text-green-700 mt-1">To Grid Distribution</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === "biomass") {
    return (
      <div className="w-full bg-background border border-border rounded-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column - Inputs */}
          <div className="flex flex-col gap-4">
            <p className="font-semibold text-foreground text-center mb-2">Feedstock Inputs</p>
            {["Agricultural Waste", "Food Waste", "Animal Manure", "Wastewater"].map((item, i) => (
              <div key={i} className="bg-green-100 border border-green-300 rounded p-3 text-center">
                <p className="text-sm font-medium text-green-900">{item}</p>
              </div>
            ))}
          </div>

          {/* Center - Process */}
          <div className="flex flex-col justify-center gap-4">
            <div className="text-center">
              <p className="text-2xl text-accent mb-2">→</p>
              <div className="bg-accent/10 border-2 border-accent rounded-lg p-4">
                <p className="font-semibold text-foreground">Anaerobic Digestion</p>
                <p className="text-xs text-foreground/60 mt-1">20-30 days</p>
              </div>
              <p className="text-2xl text-accent mt-4">↓</p>
            </div>
          </div>

          {/* Right Column - Outputs */}
          <div className="flex flex-col gap-4 md:col-span-2">
            <p className="font-semibold text-foreground text-center mb-2">Energy Outputs</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-100 border border-blue-300 rounded p-3 text-center">
                <p className="text-sm font-medium text-blue-900">Biogas</p>
                <p className="text-xs text-blue-700 mt-1">50-70% Methane</p>
              </div>
              <div className="bg-green-100 border border-green-300 rounded p-3 text-center">
                <p className="text-sm font-medium text-green-900">Electricity</p>
                <p className="text-xs text-green-700 mt-1">Via Generator</p>
              </div>
              <div className="bg-orange-100 border border-orange-300 rounded p-3 text-center">
                <p className="text-sm font-medium text-orange-900">Heat</p>
                <p className="text-xs text-orange-700 mt-1">Thermal Energy</p>
              </div>
              <div className="bg-purple-100 border border-purple-300 rounded p-3 text-center">
                <p className="text-sm font-medium text-purple-900">Digestate</p>
                <p className="text-xs text-purple-700 mt-1">Fertilizer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === "otec") {
    return (
      <div className="w-full bg-background border border-border rounded-lg p-8">
        <div className="flex flex-col items-center gap-6">
          {/* Surface Water */}
          <div className="w-full h-20 bg-gradient-to-b from-orange-300 to-orange-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-orange-900">Warm Surface Water</p>
              <p className="text-xs text-orange-800">20-26°C</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="text-2xl text-accent">↓</div>

          {/* Heat Exchanger */}
          <div className="w-full bg-accent/10 border-2 border-accent rounded-lg p-4 flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-foreground">Heat Exchangers</p>
              <p className="text-xs text-foreground/60 mt-1">Temperature Gradient Utilization</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="text-2xl text-accent">↓</div>

          {/* Turbine */}
          <div className="w-full bg-accent/10 border-2 border-accent rounded-lg p-4 flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-foreground">Turbine Generator</p>
              <p className="text-xs text-foreground/60 mt-1">Working Fluid Cycle</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="text-2xl text-accent">↓</div>

          {/* Output */}
          <div className="w-full bg-green-100 border-2 border-green-500 rounded-lg p-4 flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-green-900">Electricity Output</p>
              <p className="text-xs text-green-700 mt-1">24/7 Continuous Power</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="text-2xl text-accent">↓</div>

          {/* Deep Water */}
          <div className="w-full h-20 bg-gradient-to-b from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <p className="font-semibold text-blue-50">Cold Deep Water</p>
              <p className="text-xs text-blue-100">4-10°C (600-1000m depth)</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
