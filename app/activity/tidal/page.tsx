"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Zap, Waves, Gauge } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BlockDiagram } from "@/components/block-diagram"

export default function TidalActivity() {
  const [tideLevel, setTideLevel] = useState(50)
  const [powerOutput, setPowerOutput] = useState(0)

  // Calculate power output based on tide level
  const calculatePower = (level: number) => {
    const power = Math.pow(level / 100, 2) * 1000 // Quadratic relationship
    setPowerOutput(Math.round(power))
  }

  const handleTideChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    setTideLevel(value)
    calculatePower(value)
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Main Content */}
      <main className="flex-1">
        <div className="p-6 md:p-12">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-6"
            >
              <ArrowLeft size={20} />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Tidal Power Plant</h1>
            <p className="text-lg text-foreground/70 max-w-2xl text-pretty">
              Harness the power of ocean tides to generate clean, renewable electricity. Explore how tidal energy
              systems work and their impact on sustainable energy production.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Overview Card */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Waves className="text-accent" size={24} />
                  How Tidal Power Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">The Process</h3>
                  <ol className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">1.</span>
                      <span>
                        <strong>Tidal Movement:</strong> Ocean tides create predictable water flow patterns twice daily
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">2.</span>
                      <span>
                        <strong>Turbine Rotation:</strong> Water flow rotates underwater turbines similar to wind
                        turbines
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">3.</span>
                      <span>
                        <strong>Generator Activation:</strong> Rotating turbines drive generators to produce electricity
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">4.</span>
                      <span>
                        <strong>Power Distribution:</strong> Electricity is transmitted to the grid for consumer use
                      </span>
                    </li>
                  </ol>
                </div>
              </CardContent>
            </Card>

            {/* Key Stats Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="text-accent" size={24} />
                  Key Benefits
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Predictability</p>
                  <p className="text-sm text-foreground/70">Tides are highly predictable for years in advance</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Efficiency</p>
                  <p className="text-sm text-foreground/70">
                    Water is 800x denser than air, enabling high power density
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Reliability</p>
                  <p className="text-sm text-foreground/70">
                    Consistent energy generation with minimal environmental impact
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Block Diagram Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>System Block Diagram</CardTitle>
              <CardDescription>Visual representation of tidal power plant operation</CardDescription>
            </CardHeader>
            <CardContent>
              <BlockDiagram type="tidal" />
            </CardContent>
          </Card>

          {/* Interactive Simulator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="text-accent" size={24} />
                Interactive Tide Simulator
              </CardTitle>
              <CardDescription>Adjust the tide level to see how power output changes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Tide Level: {tideLevel}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={tideLevel}
                    onChange={handleTideChange}
                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                </div>

                {/* Power Output Display */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Current Power Output</p>
                    <p className="text-3xl font-bold text-accent">{powerOutput} kW</p>
                  </div>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Efficiency Rating</p>
                    <p className="text-3xl font-bold text-accent">{Math.round((tideLevel / 100) * 100)}%</p>
                  </div>
                </div>

                {/* Visualization */}
                <div className="mt-6 p-4 bg-background border border-border rounded-lg">
                  <p className="text-sm font-semibold text-foreground mb-4">Tide Level Visualization</p>
                  <div className="flex items-end justify-center gap-1 h-32">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-accent/30 rounded-t transition-all duration-300"
                        style={{
                          height: `${Math.max(10, (tideLevel / 100) * 100 + (Math.random() - 0.5) * 20)}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technical Specifications */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">System Components</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Underwater turbines (3-20m diameter)</li>
                    <li>• Generator units</li>
                    <li>• Submarine cables</li>
                    <li>• Control systems</li>
                    <li>• Mooring structures</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Performance Metrics</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Capacity: 1-10 MW per turbine</li>
                    <li>• Capacity Factor: 40-50%</li>
                    <li>• Lifespan: 20-25 years</li>
                    <li>• Water Depth: 20-100m</li>
                    <li>• Tidal Range: 4-12m optimal</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
