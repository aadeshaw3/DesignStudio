import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Download, 
  FileText, 
  Grid3X3, 
  Layers, 
  RotateCcw,
  Save,
  Copy,
  Eye,
  EyeOff
} from 'lucide-react';

const CADEditor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [gridVisible, setGridVisible] = useState(true);
  const [schematicElements, setSchematicElements] = useState([
    { id: 'R1', type: 'resistor', value: '10kΩ', x: 200, y: 150, label: 'R1' },
    { id: 'C1', type: 'capacitor', value: '1µF', x: 350, y: 150, label: 'C1' },
    { id: 'U1', type: 'ic', value: 'LM358', x: 500, y: 150, label: 'U1' },
    { id: 'J1', type: 'connector', value: '2-Pin', x: 100, y: 150, label: 'J1' },
  ]);

  const layers = [
    { name: 'Components', visible: true, color: 'hsl(200, 100%, 50%)' },
    { name: 'Wires', visible: true, color: 'hsl(142, 76%, 45%)' },
    { name: 'Labels', visible: true, color: 'hsl(210, 20%, 92%)' },
    { name: 'Dimensions', visible: false, color: 'hsl(48, 96%, 53%)' },
    { name: 'Notes', visible: true, color: 'hsl(300, 100%, 70%)' },
  ];

  useEffect(() => {
    drawSchematic();
  }, [gridVisible, schematicElements]);

  const drawSchematic = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set canvas background
    ctx.fillStyle = 'hsl(220, 13%, 12%)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid if visible
    if (gridVisible) {
      ctx.strokeStyle = 'hsl(220, 13%, 18%)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      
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
    }

    // Draw schematic elements
    schematicElements.forEach(element => {
      drawSchematicElement(ctx, element);
    });

    // Draw connections
    drawSchematicConnections(ctx);
  };

  const drawSchematicElement = (ctx: CanvasRenderingContext2D, element: any) => {
    const { x, y, type, label, id } = element;
    const isSelected = selectedElement === id;
    
    // Element background
    ctx.fillStyle = isSelected ? 'hsl(200, 100%, 50%)' : 'hsl(220, 13%, 20%)';
    
    switch (type) {
      case 'resistor':
        // Draw resistor symbol
        ctx.fillRect(x - 25, y - 8, 50, 16);
        ctx.strokeStyle = isSelected ? 'hsl(200, 100%, 80%)' : 'hsl(210, 20%, 92%)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 25, y - 8, 50, 16);
        
        // Zigzag pattern inside
        ctx.beginPath();
        ctx.moveTo(x - 20, y);
        for (let i = 0; i < 8; i++) {
          ctx.lineTo(x - 20 + i * 5, y + (i % 2 === 0 ? -4 : 4));
        }
        ctx.stroke();
        
        // Connection points
        ctx.fillStyle = 'hsl(142, 76%, 45%)';
        ctx.beginPath();
        ctx.arc(x - 30, y, 3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 30, y, 3, 0, 2 * Math.PI);
        ctx.fill();
        break;
        
      case 'capacitor':
        // Draw capacitor symbol
        ctx.strokeStyle = isSelected ? 'hsl(200, 100%, 80%)' : 'hsl(210, 20%, 92%)';
        ctx.lineWidth = 3;
        
        // Two parallel lines
        ctx.beginPath();
        ctx.moveTo(x - 5, y - 20);
        ctx.lineTo(x - 5, y + 20);
        ctx.moveTo(x + 5, y - 20);
        ctx.lineTo(x + 5, y + 20);
        ctx.stroke();
        
        // Connection points
        ctx.fillStyle = 'hsl(142, 76%, 45%)';
        ctx.beginPath();
        ctx.arc(x - 30, y, 3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 30, y, 3, 0, 2 * Math.PI);
        ctx.fill();
        break;
        
      case 'ic':
        // Draw IC package
        ctx.fillRect(x - 35, y - 25, 70, 50);
        ctx.strokeStyle = isSelected ? 'hsl(200, 100%, 80%)' : 'hsl(210, 20%, 92%)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 35, y - 25, 70, 50);
        
        // Pin notch
        ctx.beginPath();
        ctx.arc(x - 25, y - 25, 5, 0, Math.PI);
        ctx.stroke();
        
        // Pins
        ctx.fillStyle = 'hsl(142, 76%, 45%)';
        for (let i = 0; i < 4; i++) {
          // Left pins
          ctx.fillRect(x - 40, y - 15 + i * 10, 5, 3);
          // Right pins
          ctx.fillRect(x + 35, y - 15 + i * 10, 5, 3);
        }
        break;
        
      case 'connector':
        // Draw connector
        ctx.fillRect(x - 15, y - 15, 30, 30);
        ctx.strokeStyle = isSelected ? 'hsl(200, 100%, 80%)' : 'hsl(210, 20%, 92%)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 15, y - 15, 30, 30);
        
        // Connection points
        ctx.fillStyle = 'hsl(142, 76%, 45%)';
        ctx.beginPath();
        ctx.arc(x, y - 8, 2, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y + 8, 2, 0, 2 * Math.PI);
        ctx.fill();
        break;
    }
    
    // Draw label
    ctx.fillStyle = 'hsl(210, 20%, 92%)';
    ctx.font = '12px monospace';
    ctx.fillText(label, x - 10, y + 40);
  };

  const drawSchematicConnections = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = 'hsl(142, 76%, 45%)';
    ctx.lineWidth = 2;
    
    // Draw sample connections
    ctx.beginPath();
    
    // J1 to R1
    ctx.moveTo(115, 150);
    ctx.lineTo(170, 150);
    
    // R1 to C1
    ctx.moveTo(230, 150);
    ctx.lineTo(320, 150);
    
    // C1 to U1
    ctx.moveTo(380, 150);
    ctx.lineTo(460, 150);
    
    ctx.stroke();
    
    // Draw junction dots
    ctx.fillStyle = 'hsl(142, 76%, 45%)';
    const junctions = [
      { x: 170, y: 150 },
      { x: 320, y: 150 },
      { x: 460, y: 150 }
    ];
    
    junctions.forEach(junction => {
      ctx.beginPath();
      ctx.arc(junction.x, junction.y, 3, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

  const exportSchematic = (format: string) => {
    // Mock export functionality
    console.log(`Exporting schematic as ${format}`);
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
              
              // Check if clicked on an element
              const clickedElement = schematicElements.find(element => 
                x >= element.x - 35 && x <= element.x + 35 && 
                y >= element.y - 25 && y <= element.y + 25
              );
              
              setSelectedElement(clickedElement?.id || null);
            }}
          />
          
          {/* CAD Controls Overlay */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Button variant="toolbar" size="sm" className="gap-2">
              <Save className="w-4 h-4" />
              Save
            </Button>
            
            <Button 
              variant={gridVisible ? "default" : "ghost"} 
              size="sm"
              onClick={() => setGridVisible(!gridVisible)}
              className="gap-2"
            >
              <Grid3X3 className="w-4 h-4" />
              Grid
            </Button>
            
            <Button variant="toolbar" size="sm">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Export Controls */}
          <div className="absolute top-4 right-4 flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => exportSchematic('PDF')}
              className="gap-2"
            >
              <FileText className="w-4 h-4" />
              PDF
            </Button>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => exportSchematic('DXF')}
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              DXF
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel - Properties & Layers */}
      <div className="w-80 p-4 space-y-4">
        {selectedElement && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Element Properties</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="element-id" className="text-xs">Element ID</Label>
                <Input 
                  id="element-id"
                  value={selectedElement} 
                  className="h-8 text-sm"
                  readOnly
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="element-value" className="text-xs">Value</Label>
                <Input 
                  id="element-value"
                  value={schematicElements.find(e => e.id === selectedElement)?.value || ''}
                  className="h-8 text-sm"
                  onChange={(e) => {
                    setSchematicElements(elements =>
                      elements.map(el =>
                        el.id === selectedElement 
                          ? { ...el, value: e.target.value }
                          : el
                      )
                    );
                  }}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="element-package" className="text-xs">Package</Label>
                <Input 
                  id="element-package"
                  placeholder="e.g., 0805, DIP-8"
                  className="h-8 text-sm"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="element-tolerance" className="text-xs">Tolerance</Label>
                <Input 
                  id="element-tolerance"
                  placeholder="e.g., ±5%"
                  className="h-8 text-sm"
                />
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Layer Control
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {layers.map((layer, index) => (
              <div key={index} className="flex items-center justify-between p-2 rounded border border-border">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: layer.color }}
                  />
                  <span className="text-sm">{layer.name}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-6 w-6"
                >
                  {layer.visible ? (
                    <Eye className="w-3 h-3" />
                  ) : (
                    <EyeOff className="w-3 h-3 opacity-50" />
                  )}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Schematic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Elements:</span>
              <span>{schematicElements.length}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Connections:</span>
              <span>3</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Sheets:</span>
              <span>1</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Scale:</span>
              <span>1:1</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Design Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span>All connections verified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span>No floating nets</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span>IEC 60617 compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-warning rounded-full" />
                <span>Missing reference designators</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export { CADEditor };