import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Zap, 
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface SimulationData {
  time: number[];
  voltage: number[];
  current: number[];
}

const SimulationEngine = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationData, setSimulationData] = useState<SimulationData | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  // Mock circuit components for demo
  const circuitComponents = [
    { id: 'R1', type: 'resistor', value: '10kΩ', x: 150, y: 100, connected: true },
    { id: 'C1', type: 'capacitor', value: '1µF', x: 250, y: 100, connected: true },
    { id: 'V1', type: 'voltage_source', value: '5V', x: 50, y: 150, connected: true },
    { id: 'GND', type: 'ground', value: '0V', x: 50, y: 200, connected: true },
  ];

  const simulationStats = [
    { label: 'Frequency Response', value: '1kHz - 100kHz', icon: TrendingUp },
    { label: 'Power Consumption', value: '2.5mW', icon: Zap },
    { label: 'Simulation Time', value: '0.1ms', icon: Activity },
  ];

  useEffect(() => {
    drawCircuit();
  }, []);

  const drawCircuit = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set canvas background with grid
    ctx.fillStyle = 'hsl(220, 13%, 12%)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    ctx.strokeStyle = 'hsl(220, 13%, 18%)';
    ctx.lineWidth = 1;
    const gridSize = 20;
    
    for (let x = 0; x <= canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    
    for (let y = 0; y <= canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw components
    circuitComponents.forEach(component => {
      drawComponent(ctx, component);
    });

    // Draw connections
    drawConnections(ctx);
  };

  const drawComponent = (ctx: CanvasRenderingContext2D, component: any) => {
    const { x, y, type, id, value, connected } = component;
    
    // Component background
    ctx.fillStyle = connected ? 'hsl(200, 100%, 50%)' : 'hsl(220, 13%, 20%)';
    ctx.fillRect(x - 20, y - 15, 40, 30);
    
    // Component border
    ctx.strokeStyle = connected ? 'hsl(200, 100%, 60%)' : 'hsl(220, 13%, 30%)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 20, y - 15, 40, 30);
    
    // Component symbol based on type
    ctx.strokeStyle = 'hsl(210, 20%, 92%)';
    ctx.lineWidth = 2;
    
    switch (type) {
      case 'resistor':
        // Zigzag pattern
        ctx.beginPath();
        ctx.moveTo(x - 15, y);
        for (let i = 0; i < 6; i++) {
          ctx.lineTo(x - 15 + i * 5, y + (i % 2 === 0 ? -5 : 5));
        }
        ctx.stroke();
        break;
      case 'capacitor':
        // Two parallel lines
        ctx.beginPath();
        ctx.moveTo(x - 5, y - 10);
        ctx.lineTo(x - 5, y + 10);
        ctx.moveTo(x + 5, y - 10);
        ctx.lineTo(x + 5, y + 10);
        ctx.stroke();
        break;
      case 'voltage_source':
        // Circle with +/-
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.fillStyle = 'hsl(210, 20%, 92%)';
        ctx.font = '12px monospace';
        ctx.fillText('+', x - 15, y - 5);
        ctx.fillText('-', x + 8, y + 8);
        break;
      case 'ground':
        // Ground symbol
        ctx.beginPath();
        ctx.moveTo(x - 10, y);
        ctx.lineTo(x + 10, y);
        ctx.moveTo(x - 7, y + 5);
        ctx.lineTo(x + 7, y + 5);
        ctx.moveTo(x - 4, y + 10);
        ctx.lineTo(x + 4, y + 10);
        ctx.stroke();
        break;
    }
    
    // Component label
    ctx.fillStyle = 'hsl(210, 20%, 92%)';
    ctx.font = '10px monospace';
    ctx.fillText(id, x - 10, y + 25);
    ctx.fillText(value, x - 15, y + 35);
  };

  const drawConnections = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = isSimulating ? 'hsl(200, 100%, 50%)' : 'hsl(210, 20%, 92%)';
    ctx.lineWidth = 3;
    
    // Example connections for RC circuit
    ctx.beginPath();
    // V+ to R1
    ctx.moveTo(70, 150);
    ctx.lineTo(130, 150);
    ctx.lineTo(130, 100);
    
    // R1 to C1
    ctx.moveTo(170, 100);
    ctx.lineTo(230, 100);
    
    // C1 to GND
    ctx.moveTo(270, 100);
    ctx.lineTo(270, 200);
    ctx.lineTo(70, 200);
    
    ctx.stroke();
    
    if (isSimulating) {
      // Add animated current flow
      const time = Date.now() * 0.005;
      const flowOffset = (time % 40);
      
      ctx.strokeStyle = 'hsl(200, 100%, 80%)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 10]);
      ctx.lineDashOffset = flowOffset;
      
      ctx.beginPath();
      ctx.moveTo(70, 150);
      ctx.lineTo(130, 150);
      ctx.lineTo(130, 100);
      ctx.moveTo(170, 100);
      ctx.lineTo(230, 100);
      ctx.moveTo(270, 100);
      ctx.lineTo(270, 200);
      ctx.lineTo(70, 200);
      ctx.stroke();
      
      ctx.setLineDash([]);
    }
  };

  const startSimulation = () => {
    setIsSimulating(true);
    
    // Mock simulation data generation
    const timeData = Array.from({ length: 100 }, (_, i) => i * 0.01);
    const voltageData = timeData.map(t => 5 * (1 - Math.exp(-t / 0.01)));
    const currentData = timeData.map(t => 0.5 * Math.exp(-t / 0.01));
    
    setSimulationData({
      time: timeData,
      voltage: voltageData,
      current: currentData
    });
    
    // Animate the circuit
    const animate = () => {
      if (isSimulating) {
        drawCircuit();
        requestAnimationFrame(animate);
      }
    };
    animate();
  };

  const stopSimulation = () => {
    setIsSimulating(false);
    drawCircuit();
  };

  return (
    <div className="h-full flex bg-canvas-bg">
      {/* Main Canvas Area */}
      <div className="flex-1 p-4">
        <div className="bg-canvas-bg border border-canvas-grid rounded-lg h-full relative overflow-hidden">
          <canvas
            ref={canvasRef}
            width={800}
            height={600}
            className="w-full h-full cursor-crosshair"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              
              // Check if clicked on a component
              const clickedComponent = circuitComponents.find(comp => 
                x >= comp.x - 20 && x <= comp.x + 20 && 
                y >= comp.y - 15 && y <= comp.y + 15
              );
              
              setSelectedComponent(clickedComponent?.id || null);
            }}
          />
          
          {/* Simulation Controls Overlay */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Button
              variant={isSimulating ? "destructive" : "simulate"}
              size="sm"
              onClick={isSimulating ? stopSimulation : startSimulation}
              className="gap-2"
            >
              {isSimulating ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isSimulating ? 'Stop' : 'Start'} Simulation
            </Button>
            
            <Button variant="toolbar" size="sm" onClick={() => drawCircuit()}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Status Indicator */}
          <div className="absolute top-4 right-4">
            <Badge variant={isSimulating ? "default" : "secondary"} className="gap-2">
              {isSimulating ? (
                <Activity className="w-3 h-3 animate-pulse" />
              ) : (
                <CheckCircle className="w-3 h-3" />
              )}
              {isSimulating ? 'Simulating...' : 'Ready'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Right Panel - Waveform Viewer & Analysis */}
      <div className="w-80 p-4 space-y-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Waveform Viewer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-canvas-bg border border-canvas-grid rounded p-4 h-40">
              {simulationData ? (
                <div className="relative h-full">
                  <svg className="w-full h-full">
                    {/* Voltage waveform */}
                    <polyline
                      fill="none"
                      stroke="hsl(200, 100%, 50%)"
                      strokeWidth="2"
                      points={simulationData.voltage.map((v, i) => 
                        `${(i / simulationData.voltage.length) * 100},${100 - (v / 5) * 80}`
                      ).join(' ')}
                      vectorEffect="non-scaling-stroke"
                      transform="scale(2.4, 1)"
                    />
                    {/* Current waveform */}
                    <polyline
                      fill="none"
                      stroke="hsl(48, 96%, 53%)"
                      strokeWidth="2"
                      points={simulationData.current.map((i, idx) => 
                        `${(idx / simulationData.current.length) * 100},${100 - (i / 0.5) * 40}`
                      ).join(' ')}
                      vectorEffect="non-scaling-stroke"
                      transform="scale(2.4, 1)"
                    />
                  </svg>
                  <div className="absolute bottom-1 left-1 text-xs text-muted-foreground">
                    <span className="text-primary">Voltage</span> / <span className="text-warning">Current</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                  No simulation data
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Simulation Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {simulationStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <stat.icon className="w-4 h-4 text-primary" />
                  <span className="text-xs">{stat.label}</span>
                </div>
                <span className="text-xs font-mono">{stat.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {selectedComponent && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Component Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">Component:</span>
                  <span className="text-xs font-mono">{selectedComponent}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">Voltage:</span>
                  <span className="text-xs font-mono text-primary">
                    {isSimulating ? '3.16V' : '0V'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">Current:</span>
                  <span className="text-xs font-mono text-warning">
                    {isSimulating ? '0.32mA' : '0mA'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-muted-foreground">Power:</span>
                  <span className="text-xs font-mono">
                    {isSimulating ? '1.01mW' : '0mW'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              Analysis Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-3 h-3 text-success mt-0.5 flex-shrink-0" />
                <span>RC time constant: τ = 10ms</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-3 h-3 text-success mt-0.5 flex-shrink-0" />
                <span>Cutoff frequency: fc = 15.9Hz</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3 h-3 text-warning mt-0.5 flex-shrink-0" />
                <span>Consider higher frequency analysis</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export { SimulationEngine };