"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Flame, Leaf, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BlockDiagram } from "@/components/block-diagram"

export default function BiomassActivity() {
  const [biomassInput, setBiomassInput] = useState(50)
  const [biogas, setBiogas] = useState(0)
  const [methane, setMethane] = useState(0)

  // Calculate biogas production based on biomass input
  const calculateBiogas = (input: number) => {
    const gasProduction = (input / 100) * 500 // m³ of biogas
    const methaneContent = (input / 100) * 60 // % methane
    setBiogas(Math.round(gasProduction))
    setMethane(Math.round(methaneContent))
  }

  const handleBiomassChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    setBiomassInput(value)
    calculateBiogas(value)
  }

  const biomassTypes = [
    { name: "Agricultural Waste", percentage: 35 },
    { name: "Food Waste", percentage: 25 },
    { name: "Animal Manure", percentage: 30 },
    { name: "Wastewater Sludge", percentage: 10 },
  ]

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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Biomass Biogas System</h1>
            <p className="text-lg text-foreground/70 max-w-2xl text-pretty">
              Convert organic waste into renewable energy through anaerobic digestion. Learn how biomass biogas systems
              reduce waste while generating clean electricity and heat.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Overview Card */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="text-accent" size={24} />
                  Anaerobic Digestion Process
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">The Conversion Process</h3>
                  <ol className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">1.</span>
                      <span>
                        <strong>Feedstock Collection:</strong> Organic waste materials are collected and prepared
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">2.</span>
                      <span>
                        <strong>Anaerobic Digestion:</strong> Microorganisms break down organic matter in oxygen-free
                        environment
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">3.</span>
                      <span>
                        <strong>Biogas Production:</strong> Methane and CO₂ gases are generated during decomposition
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-accent min-w-6">4.</span>
                      <span>
                        <strong>Energy Generation:</strong> Biogas is used in generators or boilers for electricity and
                        heat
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
                  <Flame className="text-accent" size={24} />
                  Key Advantages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Waste Reduction</p>
                  <p className="text-sm text-foreground/70">Converts organic waste into valuable energy</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Carbon Neutral</p>
                  <p className="text-sm text-foreground/70">Reduces methane emissions from landfills</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-accent mb-1">Dual Output</p>
                  <p className="text-sm text-foreground/70">Produces both electricity and thermal energy</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Biomass Composition */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Typical Biomass Feedstock Composition</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {biomassTypes.map((type, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground">{type.name}</span>
                      <span className="text-sm font-semibold text-accent">{type.percentage}%</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="bg-accent h-2 rounded-full transition-all duration-300"
                        style={{ width: `${type.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Block Diagram */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>System Block Diagram</CardTitle>
              <CardDescription>Visual representation of biomass biogas conversion process</CardDescription>
            </CardHeader>
            <CardContent>
              <BlockDiagram type="biomass" />
            </CardContent>
          </Card>

          {/* Interactive Simulator */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="text-accent" size={24} />
                Biogas Production Simulator
              </CardTitle>
              <CardDescription>Adjust biomass input to see biogas production rates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Biomass Input: {biomassInput}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={biomassInput}
                    onChange={handleBiomassChange}
                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                </div>

                {/* Production Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Biogas Production</p>
                    <p className="text-3xl font-bold text-accent">{biogas} m³</p>
                  </div>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Methane Content</p>
                    <p className="text-3xl font-bold text-accent">{methane}%</p>
                  </div>
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm text-foreground/70 mb-1">Energy Equivalent</p>
                    <p className="text-3xl font-bold text-accent">{Math.round(biogas * 0.6)} kWh</p>
                  </div>
                </div>

                {/* Visualization */}
                <div className="mt-6 p-4 bg-background border border-border rounded-lg">
                  <p className="text-sm font-semibold text-foreground mb-4">Gas Production Over Time</p>
                  <div className="flex items-end justify-center gap-1 h-32">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-accent/30 rounded-t transition-all duration-300"
                        style={{
                          height: `${Math.max(5, (biogas / 500) * 100 * (0.7 + Math.random() * 0.3))}%`,
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-foreground/60 text-center mt-2">24-hour production cycle</p>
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
                  <h4 className="font-semibold text-foreground mb-3">Digester Parameters</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Temperature: 35-40°C (mesophilic)</li>
                    <li>• Retention Time: 20-30 days</li>
                    <li>• pH Level: 6.8-7.2</li>
                    <li>• Capacity: 100-5000 m³</li>
                    <li>• Feedstock Dry Matter: 5-15%</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Output Characteristics</h4>
                  <ul className="space-y-2 text-foreground/80 text-sm">
                    <li>• Biogas Yield: 150-300 m³/ton</li>
                    <li>• Methane Content: 50-70%</li>
                    <li>• Energy Content: 6-7 kWh/m³</li>
                    <li>• System Efficiency: 70-85%</li>
                    <li>• Payback Period: 5-8 years</li>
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
