import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  TrendingUp, 
  DollarSign,
  Package,
  Search,
  ShoppingCart,
  AlertCircle,
  CheckCircle,
  Lightbulb
} from 'lucide-react';

interface BOMItem {
  id: string;
  partName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  manufacturer: string;
  partNumber: string;
  package: string;
  tolerance?: string;
  vendorLink?: string;
  inStock: boolean;
  leadTime: string;
}

const BOMGenerator = () => {
  const [bomItems, setBomItems] = useState<BOMItem[]>([
    {
      id: 'R1',
      partName: 'Resistor 10kΩ',
      description: 'Thick Film Resistor, 1/4W, ±5%',
      quantity: 1,
      unitPrice: 0.05,
      totalPrice: 0.05,
      manufacturer: 'Yageo',
      partNumber: 'RC0805FR-0710KL',
      package: '0805',
      tolerance: '±5%',
      vendorLink: 'https://digikey.com/product/RC0805FR-0710KL',
      inStock: true,
      leadTime: '24 hours'
    },
    {
      id: 'C1',
      partName: 'Capacitor 1µF',
      description: 'Ceramic Capacitor, X7R, 50V',
      quantity: 1,
      unitPrice: 0.12,
      totalPrice: 0.12,
      manufacturer: 'Murata',
      partNumber: 'GRM21BR71H105KA12L',
      package: '0805',
      vendorLink: 'https://digikey.com/product/GRM21BR71H105KA12L',
      inStock: true,
      leadTime: '24 hours'
    },
    {
      id: 'U1',
      partName: 'Op-Amp LM358',
      description: 'Dual Op-Amp, SOIC-8',
      quantity: 1,
      unitPrice: 0.89,
      totalPrice: 0.89,
      manufacturer: 'Texas Instruments',
      partNumber: 'LM358DR',
      package: 'SOIC-8',
      vendorLink: 'https://digikey.com/product/LM358DR',
      inStock: false,
      leadTime: '2-3 weeks'
    },
    {
      id: 'J1',
      partName: 'Connector 2-Pin',
      description: 'Terminal Block, 5.08mm Pitch',
      quantity: 1,
      unitPrice: 0.75,
      totalPrice: 0.75,
      manufacturer: 'Phoenix Contact',
      partNumber: 'MKDS_1,5/2-5.08',
      package: 'Through-hole',
      vendorLink: 'https://digikey.com/product/MKDS_1,5/2-5.08',
      inStock: true,
      leadTime: '24 hours'
    }
  ]);

  const [totalCost, setTotalCost] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const total = bomItems.reduce((sum, item) => sum + item.totalPrice, 0);
    setTotalCost(total);
  }, [bomItems]);

  useEffect(() => {
    // Mock AI suggestions based on BOM analysis
    const mockSuggestions = [
      'Consider using 0603 package for R1 to save 15% cost',
      'Alternative LM358 from ON Semiconductor in stock',
      'Bulk pricing available for quantities >100',
      'Consider ceramic capacitor upgrade for better temperature stability'
    ];
    setSuggestions(mockSuggestions);
  }, [bomItems]);

  const updateQuantity = (id: string, newQuantity: number) => {
    setBomItems(items =>
      items.map(item =>
        item.id === id 
          ? { ...item, quantity: newQuantity, totalPrice: item.unitPrice * newQuantity }
          : item
      )
    );
  };

  const exportBOM = (format: string) => {
    console.log(`Exporting BOM as ${format}`);
    // Mock export functionality
  };

  const sendToQuantanex = () => {
    const projectId = `proj_${Date.now()}`;
    const quantanexUrl = `https://quantanex.co.in/store?projectId=${projectId}&bom=${encodeURIComponent(JSON.stringify(bomItems))}`;
    console.log('Opening Quantanex store:', quantanexUrl);
    // In a real implementation, this would open the browser
  };

  const filteredItems = bomItems.filter(item =>
    item.partName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.manufacturer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-canvas-bg p-4">
      {/* Header with Stats */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Parts</p>
                <p className="text-2xl font-bold">{bomItems.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Total Cost</p>
                <p className="text-2xl font-bold">${totalCost.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">In Stock</p>
                <p className="text-2xl font-bold">{bomItems.filter(item => item.inStock).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">Lead Time</p>
                <p className="text-2xl font-bold">24h</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4 flex-1">
        {/* Main BOM Table */}
        <div className="flex-1">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Bill of Materials</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search parts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline" size="sm" onClick={() => exportBOM('PDF')}>
                    <FileText className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => exportBOM('Excel')}>
                    <Download className="w-4 h-4 mr-2" />
                    Excel
                  </Button>
                  <Button variant="simulate" size="sm" onClick={sendToQuantanex}>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Buy on Quantanex
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-auto max-h-96">
                <table className="w-full">
                  <thead className="bg-secondary/50 sticky top-0">
                    <tr className="text-left text-sm">
                      <th className="p-3">Ref</th>
                      <th className="p-3">Part Name</th>
                      <th className="p-3">Description</th>
                      <th className="p-3">Qty</th>
                      <th className="p-3">Unit Price</th>
                      <th className="p-3">Total</th>
                      <th className="p-3">Manufacturer</th>
                      <th className="p-3">Part Number</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.map((item, index) => (
                      <tr key={item.id} className="border-b border-border hover:bg-secondary/30">
                        <td className="p-3 font-mono text-sm">{item.id}</td>
                        <td className="p-3 font-medium">{item.partName}</td>
                        <td className="p-3 text-sm text-muted-foreground">{item.description}</td>
                        <td className="p-3">
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                            className="w-16 h-8 text-center"
                            min="0"
                          />
                        </td>
                        <td className="p-3 font-mono">${item.unitPrice.toFixed(2)}</td>
                        <td className="p-3 font-mono font-medium">${item.totalPrice.toFixed(2)}</td>
                        <td className="p-3 text-sm">{item.manufacturer}</td>
                        <td className="p-3 font-mono text-sm">{item.partNumber}</td>
                        <td className="p-3">
                          <Badge variant={item.inStock ? "default" : "destructive"}>
                            {item.inStock ? (
                              <CheckCircle className="w-3 h-3 mr-1" />
                            ) : (
                              <AlertCircle className="w-3 h-3 mr-1" />
                            )}
                            {item.inStock ? 'In Stock' : 'Backorder'}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Button variant="ghost" size="sm" asChild>
                            <a href={item.vendorLink} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Summary Row */}
              <div className="bg-secondary/50 p-4 border-t border-border">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total BOM Cost:</span>
                  <span className="text-xl font-bold">${totalCost.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - AI Suggestions & Analysis */}
        <div className="w-80 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-warning" />
                AI Cost Optimization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="p-3 bg-secondary/30 rounded border border-border">
                  <p className="text-sm">{suggestion}</p>
                  <Button variant="ghost" size="sm" className="mt-2 h-6 text-xs">
                    Apply Suggestion
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Supply Chain Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Availability Risk:</span>
                  <Badge variant="secondary">Medium</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Price Volatility:</span>
                  <Badge variant="default">Low</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Lead Time Risk:</span>
                  <Badge variant="destructive">High</Badge>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded">
                <p className="text-xs text-warning-foreground">
                  ⚠️ LM358DR has extended lead time. Consider alternative: LM358APG (Texas Instruments)
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Components:</span>
                  <span>${totalCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping (Est.):</span>
                  <span>$8.50</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (Est.):</span>
                  <span>$0.12</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-medium">
                  <span>Total Project Cost:</span>
                  <span>${(totalCost + 8.50 + 0.12).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Procurement Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="simulate" size="sm" className="w-full" onClick={sendToQuantanex}>
                <ShoppingCart className="w-4 h-4 mr-2" />
                Order from Quantanex
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" />
                Compare Suppliers
              </Button>
              <Button variant="ghost" size="sm" className="w-full">
                <FileText className="w-4 h-4 mr-2" />
                Request Quote
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export { BOMGenerator };