"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Thermometer, Droplets, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BlockDiagram } from "@/components/block-diagram"

export default function OTECActivity() {
  const [surfaceTemp, setSurfaceTemp] = useState(26)
  const [deepTemp, setDeepTemp] = useState(4)
  const [powerOutput, setPowerOutput] = useState(0)

  // Calculate power output based on temperature difference
  const calculatePower = (surface: number, deep: number) => {
    const tempDiff = surface - deep
    // Carnot efficiency approximation
    const efficiency = (tempDiff / (surface + 273.15)) * 100
    const power = tempDiff * tempDiff * 50 // Simplified power calculation
    setPowerOutput(Math.round(power))
  }

  const handleSurfaceTempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    setSurfaceTemp(value)
    calculatePower(value, deepTemp)
  }

  const handleDeepTempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    setDeepTemp(value)
    calculatePower(surfaceTemp, value)
  }

  const tempDifference = surfaceTemp - deepTemp
  const efficiency = tempDifference > 0 ? ((tempDifference / (surfaceTemp + 273.15)) * 100).toFixed(1) : 0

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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Ocean Thermal Energy Conversion (OTEC)
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl text-pretty">
              Harness the temperature difference between warm surface water and cold deep ocean water to generate
              electricity. Discover how OTEC systems provide sustainable energy from tropical and subtropical oceans.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Overview Card */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="text-accent" size={24} />
                  How OTEC Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">The Thermodynamic Process</h3>
                  <ol className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">1.</span>
                      <span>
                        <strong>Warm Water Intake:</strong> Surface water (20-26°C) is drawn into the system
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">2.</span>
                      <span>
                        <strong>Cold Water Intake:</strong> Deep ocean water (4-10°C) is pumped from 600-1000m depth
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">3.</span>
                      <span>
                        <strong>Heat Exchange:</strong> Temperature difference drives a working fluid through a cycle
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">4.</span>
                      <span>
                        <strong>Power Generation:</strong> Turbine rotation generates electricity from the thermal
                        gradient
                      </span>
                    </li>
                  </ol>
                </div>
              </CardContent>
            </Card>

            {/* Key Benefits Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="text-accent" size={24} />
                  Key Advantages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Continuous Operation</p>
                  <p className="text-sm text-foreground/70">24/7 power generation independent of weather</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Minimal Environmental Impact</p>
                  <p className="text-sm text-foreground/70">No emissions or fuel consumption required</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Co-benefits</p>
                  <p className="text-sm text-foreground/70">Fresh water and aquaculture opportunities</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Block Diagram Section */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>System Block Diagram</CardTitle>
              <CardDescription>Visual representation of OTEC system operation</CardDescription>
            </CardHeader>
            <CardContent>
              <BlockDiagram type="otec" />
            </CardContent>
          </Card>

          {/* Interactive Temperature Simulator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="text-accent" size={24} />
                OTEC Temperature Simulator
              </CardTitle>
              <CardDescription>Adjust water temperatures to see power output changes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-6">
                {/* Surface Temperature Control */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Surface Water Temperature: {surfaceTemp}°C
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="32"
                    value={surfaceTemp}
                    onChange={handleSurfaceTempChange}
                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                  <p className="text-xs text-foreground/60 mt-1">Typical range: 20-26°C</p>
                </div>

                {/* Deep Temperature Control */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Deep Water Temperature: {deepTemp}°C
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="10"
                    value={deepTemp}
                    onChange={handleDeepTempChange}
                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                  <p className="text-xs text-foreground/60 mt-1">Typical range: 4-8°C</p>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Temperature Difference</p>
                    <p className="text-3xl font-bold text-accent">{tempDifference}°C</p>
                  </div>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Carnot Efficiency</p>
                    <p className="text-3xl font-bold text-accent">{efficiency}%</p>
                  </div>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Power Output</p>
                    <p className="text-3xl font-bold text-accent">{powerOutput} kW</p>
                  </div>
                </div>

                {/* Temperature Gradient Visualization */}
                <div className="mt-6 p-4 bg-background border border-border rounded-lg">
                  <p className="text-sm font-semibold text-foreground mb-4">Ocean Temperature Profile</p>
                  <div className="flex items-end justify-between h-40 gap-4">
                    {/* Surface Water */}
                    <div className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gradient-to-b from-orange-400 to-orange-300 rounded-t transition-all duration-300"
                        style={{ height: `${(surfaceTemp / 32) * 100}%` }}
                      />
                      <p className="text-xs text-foreground/60 mt-2">Warm</p>
                      <p className="text-sm font-semibold text-accent">{surfaceTemp}°C</p>
                    </div>

                    {/* Gradient Arrow */}
                    <div className="flex items-center justify-center">
                      <div className="text-2xl text-accent">→</div>
                    </div>

                    {/* Deep Water */}
                    <div className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gradient-to-b from-blue-400 to-blue-600 rounded-t transition-all duration-300"
                        style={{ height: `${(deepTemp / 32) * 100}%` }}
                      />
                      <p className="text-xs text-foreground/60 mt-2">Cold</p>
                      <p className="text-sm font-semibold text-accent">{deepTemp}°C</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Types */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>OTEC System Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-3">Closed-Cycle OTEC</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Uses working fluid (ammonia or refrigerant)</li>
                    <li>• Evaporates in warm water heat exchanger</li>
                    <li>• Condenses in cold water heat exchanger</li>
                    <li>• Drives turbine for power generation</li>
                    <li>• Most developed technology</li>
                  </ul>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-3">Open-Cycle OTEC</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Uses seawater directly as working fluid</li>
                    <li>• Flash evaporation in vacuum chamber</li>
                    <li>• Vapor drives turbine</li>
                    <li>• Produces fresh water as byproduct</li>
                    <li>• Lower efficiency but dual benefits</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technical Specifications */}
          <Card>
            <CardHeader>
              <CardTitle>System Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Operating Parameters</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Minimum Temperature Difference: 20°C</li>
                    <li>• Optimal Latitude: 20°N to 20°S</li>
                    <li>• Water Intake Depth: 600-1000m</li>
                    <li>• Pipe Diameter: 1-2m</li>
                    <li>• Platform Depth: 800-1000m</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Performance Metrics</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Theoretical Efficiency: 3-5%</li>
                    <li>• Practical Efficiency: 2-3%</li>
                    <li>• Capacity: 10-100 MW per plant</li>
                    <li>• Capacity Factor: 70-90%</li>
                    <li>• Lifespan: 30+ years</li>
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
