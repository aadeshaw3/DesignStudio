import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  Cpu, 
  PenTool, 
  FileText, 
  Brain, 
  Plus, 
  FolderOpen, 
  Play, 
  Download,
  Grid3X3,
  Settings,
  Layers,
  MousePointer,
  Move,
  RotateCcw,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { SimulationEngine } from './SimulationEngine';
import { CADEditor } from './CADEditor';
import { BOMGenerator } from './BOMGenerator';
import { AIAssistant } from './AIAssistant';

const Workspace = () => {
  const [activeTab, setActiveTab] = useState('simulation');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toolbarButtons = [
    { icon: Plus, label: 'New Project', variant: 'toolbar' as const },
    { icon: FolderOpen, label: 'Open', variant: 'toolbar' as const },
    { icon: Play, label: 'Simulate', variant: 'simulate' as const },
    { icon: Download, label: 'Export', variant: 'toolbar' as const },
  ];

  const canvasTools = [
    { icon: MousePointer, label: 'Select', active: true },
    { icon: Move, label: 'Pan' },
    { icon: PenTool, label: 'Wire' },
    { icon: Grid3X3, label: 'Component' },
    { icon: RotateCcw, label: 'Rotate' },
  ];

  return (
    <div className="h-screen flex flex-col bg-background text-foreground selection:bg-primary/20 selection:text-primary-foreground">
      {/* Premium Top Toolbar */}
      <div className="flex items-center justify-between px-8 py-5 glass-panel">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-5">
            <div className="group">
              <div className="w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow hover-float hover-glow relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-100 blur-xl transition-all duration-700"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <Cpu className="w-7 h-7 text-primary-foreground relative z-10" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight heading-gradient">Quantum Design Studio</h1>
              <p className="text-sm text-muted-foreground font-medium tracking-wide">Professional Creative Design Platform</p>
            </div>
          </div>
          
          <Separator orientation="vertical" className="h-8 mx-6 bg-border/10" />
          
          <div className="flex items-center gap-4">
            {toolbarButtons.map((button, index) => (
              <Button
                key={index}
                variant={button.variant}
                size="default"
                className="gap-3 px-5 h-11 font-medium rounded-xl hover:bg-primary/10 hover:text-primary hover-float transition-all duration-300"
              >
                <button.icon className="w-5 h-5" />
                {button.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center glass-panel rounded-xl p-1.5">
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-9 h-9 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300"
            >
              <ZoomOut className="w-5 h-5" />
            </Button>
            <span className="text-sm font-medium text-muted-foreground px-3">100%</span>
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-9 h-9 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300"
            >
              <ZoomIn className="w-5 h-5" />
            </Button>
          </div>
          <Separator orientation="vertical" className="h-7 mx-2 bg-border/10" />
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-11 h-11 rounded-xl hover:bg-primary/10 hover:text-primary hover-float transition-all duration-300"
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Premium Left Sidebar - Component Library */}
        <div className={`glass-panel bg-gradient-sidebar transition-all duration-500 ${
          sidebarCollapsed ? 'w-12' : 'w-72'
        }`}>
          <div className="p-3 border-b border-border">
            <div className="flex items-center justify-between">
              {!sidebarCollapsed && <h3 className="font-semibold">Component Library</h3>}
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <Layers className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {!sidebarCollapsed && (
            <div className="p-3 space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2 text-muted-foreground">Basic Components</h4>
                <div className="grid grid-cols-2 gap-2">
                  {['Resistor', 'Capacitor', 'Inductor', 'Diode'].map((component) => (
                    <Card key={component} className="p-3 cursor-pointer hover:bg-secondary transition-colors">
                      <div className="w-8 h-8 bg-canvas-bg rounded border border-canvas-grid mx-auto mb-1"></div>
                      <p className="text-xs text-center">{component}</p>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-2 text-muted-foreground">Active Components</h4>
                <div className="grid grid-cols-2 gap-2">
                  {['Transistor', 'Op-Amp', 'MCU', 'IC'].map((component) => (
                    <Card key={component} className="p-3 cursor-pointer hover:bg-secondary transition-colors">
                      <div className="w-8 h-8 bg-canvas-bg rounded border border-canvas-grid mx-auto mb-1"></div>
                      <p className="text-xs text-center">{component}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Canvas Tools */}
          <div className="flex items-center gap-2 p-3 bg-card border-b border-border">
            {canvasTools.map((tool, index) => (
              <Button
                key={index}
                variant={tool.active ? "default" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <tool.icon className="w-4 h-4" />
                {tool.label}
              </Button>
            ))}
          </div>

          {/* Tabbed Workspace */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-4 bg-card border-b border-border rounded-none">
              <TabsTrigger value="simulation" className="gap-2">
                <Cpu className="w-4 h-4" />
                Simulation
              </TabsTrigger>
              <TabsTrigger value="cad" className="gap-2">
                <PenTool className="w-4 h-4" />
                CAD Editor
              </TabsTrigger>
              <TabsTrigger value="bom" className="gap-2">
                <FileText className="w-4 h-4" />
                BOM Generator
              </TabsTrigger>
              <TabsTrigger value="ai" className="gap-2">
                <Brain className="w-4 h-4" />
                AI Assistant
              </TabsTrigger>
            </TabsList>

            <div className="flex-1">
              <TabsContent value="simulation" className="h-full m-0">
                <SimulationEngine />
              </TabsContent>
              
              <TabsContent value="cad" className="h-full m-0">
                <CADEditor />
              </TabsContent>
              
              <TabsContent value="bom" className="h-full m-0">
                <BOMGenerator />
              </TabsContent>
              
              <TabsContent value="ai" className="h-full m-0">
                <AIAssistant />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Right Sidebar - Properties Panel */}
        <div className="w-80 bg-card border-l border-border">
          <div className="p-3 border-b border-border">
            <h3 className="font-semibold">Properties</h3>
          </div>
          
          <div className="p-3 space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Selected Component</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground">Type</label>
                  <p className="text-sm">Resistor</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Value</label>
                  <p className="text-sm">10kΩ</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Tolerance</label>
                  <p className="text-sm">±5%</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Package</label>
                  <p className="text-sm">0805</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Layer Control</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {['Components', 'Wires', 'Labels', 'Grid'].map((layer) => (
                  <div key={layer} className="flex items-center justify-between">
                    <span className="text-sm">{layer}</span>
                    <div className="w-4 h-4 bg-primary rounded-sm"></div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workspace;