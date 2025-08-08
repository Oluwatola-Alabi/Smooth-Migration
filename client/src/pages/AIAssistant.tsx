import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Plane, Send, Bot, User, IdCard, GraduationCap, Home, Stethoscope, Calculator, Car } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";

interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'ai',
      content: "Hi! I'm your AI relocation assistant. I can help you with information about visa requirements, school systems, healthcare, and more. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [autoUpdate, setAutoUpdate] = useState(false);
  const { toast } = useToast();

  const sendMessage = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/ai/chat", { 
        message,
        context: { autoUpdate }
      });
      return response.json();
    },
    onSuccess: (data) => {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'ai',
        content: data.response,
        timestamp: new Date()
      }]);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    // Send to AI
    sendMessage.mutate(inputMessage);
    setInputMessage("");
  };

  const quickActions = [
    {
      icon: IdCard,
      label: "Check visa requirements",
      color: "text-blue-600",
      query: "What are the visa requirements for my destination country?"
    },
    {
      icon: GraduationCap,
      label: "Find schools in my area", 
      color: "text-green-600",
      query: "Can you help me find information about schools in my destination city?"
    },
    {
      icon: Home,
      label: "Housing market info",
      color: "text-orange-500",
      query: "What should I know about the housing market in my destination?"
    },
    {
      icon: Stethoscope,
      label: "Healthcare system guide",
      color: "text-red-500", 
      query: "How does the healthcare system work in my destination country?"
    },
    {
      icon: Calculator,
      label: "Tax obligations",
      color: "text-green-500",
      query: "What are my tax obligations when moving internationally?"
    },
    {
      icon: Car,
      label: "Driving license transfer",
      color: "text-purple-500",
      query: "How do I transfer or convert my driving license?"
    }
  ];

  const handleQuickAction = (query: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user', 
      content: query,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    sendMessage.mutate(query);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Smooth Migration</h1>
                <p className="text-sm text-gray-600">International Relocation Planning</p>
              </div>
            </div>
            <UserMenu />
          </div>
        </div>
      </header>

      <Navigation />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">AI Relocation Assistant</h2>
          <p className="text-xl text-gray-600">Ask questions and get personalized advice for your move</p>
        </div>

        {/* Chat Interface */}
        <Card className="mb-8 overflow-hidden">
          {/* Chat Messages */}
          <div className="h-96 p-6 overflow-y-auto bg-gray-50">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex items-start ${message.role === 'user' ? 'justify-end' : ''}`}>
                  {message.role === 'ai' && (
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className={`max-w-md p-4 rounded-lg shadow-sm ${
                    message.role === 'ai' 
                      ? 'bg-white text-gray-900' 
                      : 'bg-primary text-white'
                  }`}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                    <div className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center ml-3 flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              {sendMessage.isPending && (
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                    <Bot className="w-4 h-4 text-white animate-pulse" />
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm max-w-md">
                    <p className="text-gray-600">Thinking...</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-gray-200">
            <form onSubmit={handleSubmit} className="flex items-center space-x-4">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about schools, healthcare, immigration, or anything else..."
                className="flex-1"
                disabled={sendMessage.isPending}
              />
              <Button 
                type="submit" 
                disabled={sendMessage.isPending || !inputMessage.trim()}
                className="bg-primary hover:bg-blue-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
            <div className="flex items-center mt-4">
              <Checkbox
                id="autoUpdate"
                checked={autoUpdate}
                onCheckedChange={(checked) => setAutoUpdate(!!checked)}
              />
              <Label htmlFor="autoUpdate" className="ml-2 text-sm text-gray-600">
                Auto-update checklist from web sources
              </Label>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="p-4 h-auto justify-start text-left hover:shadow-md transition-shadow"
                  onClick={() => handleQuickAction(action.query)}
                  disabled={sendMessage.isPending}
                >
                  <action.icon className={`w-5 h-5 mr-3 ${action.color}`} />
                  <span className="font-medium">{action.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
