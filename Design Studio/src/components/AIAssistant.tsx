import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Brain, 
  Send, 
  Lightbulb, 
  TrendingUp,
  Zap,
  GitBranch,
  Users,
  MessageSquare,
  Bot,
  User,
  Clock,
  CheckCircle,
  AlertTriangle,
  Target
} from 'lucide-react';

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface Collaboration {
  user: string;
  action: string;
  timestamp: Date;
  changes: string[];
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: 'Hello! I\'m your AI design assistant. I can help optimize your circuit design, suggest component alternatives, and analyze your schematics for potential improvements.',
      timestamp: new Date(Date.now() - 60000),
      suggestions: [
        'Analyze current circuit',
        'Suggest cost optimizations',
        'Check for design errors',
        'Recommend alternatives'
      ]
    }
  ]);
  
  const [currentMessage, setCurrentMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [collaborators] = useState<Collaboration[]>([
    {
      user: 'Sarah Chen',
      action: 'Modified R1 value from 5kΩ to 10kΩ',
      timestamp: new Date(Date.now() - 300000),
      changes: ['Component value updated', 'Simulation parameters adjusted']
    },
    {
      user: 'Mike Rodriguez',
      action: 'Added capacitor C2 for decoupling',
      timestamp: new Date(Date.now() - 600000),
      changes: ['New component added', 'Circuit topology modified']
    },
    {
      user: 'AI Assistant',
      action: 'Suggested power optimization',
      timestamp: new Date(Date.now() - 900000),
      changes: ['Efficiency analysis completed', 'Alternative components proposed']
    }
  ]);

  const designInsights = [
    {
      title: 'Power Efficiency',
      value: '87%',
      trend: 'up',
      icon: Zap,
      color: 'text-success'
    },
    {
      title: 'Cost Optimization',
      value: '23%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-primary'
    },
    {
      title: 'Design Compliance',
      value: '95%',
      trend: 'stable',
      icon: Target,
      color: 'text-success'
    }
  ];

  const aiSuggestions = [
    {
      type: 'optimization',
      title: 'Reduce Power Consumption',
      description: 'Replace LM358 with LMV358 for 50% power reduction',
      impact: 'High',
      effort: 'Low'
    },
    {
      type: 'cost',
      title: 'Component Cost Savings',
      description: 'Use 0603 package resistors instead of 0805 for 15% cost reduction',
      impact: 'Medium',
      effort: 'Low'
    },
    {
      type: 'reliability',
      title: 'Improve Reliability',
      description: 'Add bypass capacitors to reduce noise and improve stability',
      impact: 'High',
      effort: 'Medium'
    },
    {
      type: 'design',
      title: 'Layout Optimization',
      description: 'Minimize trace lengths for high-frequency signals',
      impact: 'Medium',
      effort: 'High'
    }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: currentMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(currentMessage),
        timestamp: new Date(),
        suggestions: generateSuggestions(currentMessage)
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const responses = {
      'analyze': 'I\'ve analyzed your current circuit design. The RC low-pass filter looks good, but I notice the cutoff frequency might be too low for your application. Consider reducing R1 to 5kΩ to increase the cutoff frequency to ~32Hz.',
      'optimize': 'Based on your BOM, I can suggest several optimizations: 1) Replace the LM358 with LMV358 for lower power consumption, 2) Use 0603 resistors for cost savings, 3) Add a bypass capacitor for better stability.',
      'cost': 'I\'ve identified several cost reduction opportunities: Switch to bulk packaging (saves 12%), use alternative suppliers (saves 8%), and consider functional equivalents (saves 15%). Total potential savings: 35%.',
      'error': 'I\'ve checked your design for common errors. Everything looks good! Your power connections are correct, component values are within reasonable ranges, and I don\'t see any obvious issues.',
      'default': 'I understand you\'re looking for help with your design. Could you be more specific about what aspect you\'d like me to focus on? I can help with circuit analysis, component selection, cost optimization, or design validation.'
    };

    const input = userInput.toLowerCase();
    if (input.includes('analyz')) return responses.analyze;
    if (input.includes('optim')) return responses.optimize;
    if (input.includes('cost')) return responses.cost;
    if (input.includes('error') || input.includes('check')) return responses.error;
    return responses.default;
  };

  const generateSuggestions = (userInput: string): string[] => {
    return [
      'Show detailed analysis',
      'Apply suggested changes',
      'Compare alternatives',
      'Export recommendations'
    ];
  };

  const handleSuggestionClick = (suggestion: string) => {
    setCurrentMessage(suggestion);
  };

  return (
    <div className="h-full flex bg-canvas-bg p-4 gap-4">
      {/* Left Panel - AI Chat */}
      <div className="flex-1 flex flex-col">
        <Card className="flex-1 flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              AI Design Assistant
              <Badge variant="default" className="ml-auto">
                Online
              </Badge>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        message.type === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-gradient-primary text-primary-foreground'
                      }`}>
                        {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      
                      <div className={`rounded-lg p-3 ${
                        message.type === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                        
                        {message.suggestions && (
                          <div className="mt-3 space-y-1">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="ghost"
                                size="sm"
                                className="h-6 text-xs"
                                onClick={() => handleSuggestionClick(suggestion)}
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-secondary rounded-lg p-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
            
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask me about your circuit design..."
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1"
                />
                <Button onClick={sendMessage} disabled={!currentMessage.trim() || isTyping}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Panel - Insights & Collaboration */}
      <div className="w-80 space-y-4">
        {/* Design Insights */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Design Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {designInsights.map((insight, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <insight.icon className={`w-4 h-4 ${insight.color}`} />
                  <span className="text-sm">{insight.title}</span>
                </div>
                <Badge variant="outline">{insight.value}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Suggestions */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-warning" />
              Smart Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiSuggestions.map((suggestion, index) => (
              <div key={index} className="p-3 bg-secondary/30 rounded border border-border">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-medium">{suggestion.title}</h4>
                  <Badge 
                    variant={suggestion.impact === 'High' ? 'default' : suggestion.impact === 'Medium' ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {suggestion.impact}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{suggestion.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Effort: {suggestion.effort}</span>
                  <Button variant="ghost" size="sm" className="h-6 text-xs">
                    Apply
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Real-time Collaboration */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Users className="w-4 h-4" />
              Collaboration
              <Badge variant="default" className="ml-auto">
                3 active
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {collaborators.map((collab, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center text-xs text-primary-foreground">
                      {collab.user[0]}
                    </div>
                    <span className="text-sm font-medium">{collab.user}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {Math.floor((Date.now() - collab.timestamp.getTime()) / 60000)}m ago
                  </div>
                </div>
                <p className="text-xs text-muted-foreground pl-8">{collab.action}</p>
                {collab.changes.length > 0 && (
                  <div className="pl-8 space-y-1">
                    {collab.changes.map((change, changeIndex) => (
                      <div key={changeIndex} className="flex items-center gap-2 text-xs">
                        <GitBranch className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{change}</span>
                      </div>
                    ))}
                  </div>
                )}
                {index < collaborators.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start">
              <TrendingUp className="w-4 h-4 mr-2" />
              Optimize Design
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <CheckCircle className="w-4 h-4 mr-2" />
              Validate Design
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Check for Errors
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start">
              <MessageSquare className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export { AIAssistant };