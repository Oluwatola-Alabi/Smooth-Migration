import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plane, HelpCircle, MessageCircle, Mail, Phone, Book, Video, ExternalLink } from "lucide-react";

export default function Help() {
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
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Help & Support</h2>
          <p className="text-xl text-gray-600">Find answers to your questions or get in touch with our team</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Search */}
            <Card>
              <CardContent className="p-6">
                <div className="relative">
                  <HelpCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search for help articles, guides, or FAQs..."
                    className="pl-12 h-12 text-lg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Popular Articles */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Book className="w-5 h-5 mr-2" />
                  Popular Help Articles
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 text-left justify-start">
                    <div>
                      <h4 className="font-medium">Getting Started Guide</h4>
                      <p className="text-sm text-gray-600">Complete walkthrough of the platform</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 text-left justify-start">
                    <div>
                      <h4 className="font-medium">Creating Your Checklist</h4>
                      <p className="text-sm text-gray-600">How to generate personalized tasks</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 text-left justify-start">
                    <div>
                      <h4 className="font-medium">Understanding Timelines</h4>
                      <p className="text-sm text-gray-600">How to read and use your timeline</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 text-left justify-start">
                    <div>
                      <h4 className="font-medium">Service Partners</h4>
                      <p className="text-sm text-gray-600">Working with recommended providers</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do I create my personalized checklist?</AccordionTrigger>
                    <AccordionContent>
                      To create your personalized checklist, complete the 5-step onboarding process. This includes 
                      providing your departure date, destination country, purpose of travel, and service preferences. 
                      Our AI will generate a customized checklist based on your specific requirements.
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Can I modify my checklist after it's created?</AccordionTrigger>
                    <AccordionContent>
                      Yes! You can mark tasks as complete, add notes, and even add custom tasks. If you need to 
                      make major changes to your travel plans, you can start a new onboarding process or contact 
                      support for assistance.
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-3">
                    <AccordionTrigger>How accurate are the timeline estimates?</AccordionTrigger>
                    <AccordionContent>
                      Timeline estimates are based on typical processing times and best practices for international 
                      relocations. However, actual times can vary based on your specific country pair, immigration 
                      status, and current processing backlogs. We recommend starting early and checking official 
                      government sources for the most current information.
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-4">
                    <AccordionTrigger>Are the recommended services free to use?</AccordionTrigger>
                    <AccordionContent>
                      The service recommendations are free to browse. However, the actual services provided by our 
                      partners have their own pricing. We've partnered with trusted providers to potentially offer 
                      special rates for our users, but pricing varies by service and your specific needs.
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-5">
                    <AccordionTrigger>Can I use this for domestic moves?</AccordionTrigger>
                    <AccordionContent>
                      Smooth Migration is specifically designed for international relocations. While some tasks may 
                      apply to domestic moves, our checklist templates, timelines, and service partners are optimized 
                      for cross-border relocations with their unique visa, documentation, and logistics requirements.
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-6">
                    <AccordionTrigger>How do I contact customer support?</AccordionTrigger>
                    <AccordionContent>
                      You can reach our support team through the contact options in the sidebar, including live chat, 
                      email, or phone. We typically respond to emails within 24 hours and live chat is available 
                      during business hours (9 AM - 6 PM PST, Monday-Friday).
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Video Tutorials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Video className="w-5 h-5 mr-2" />
                  Video Tutorials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="w-full h-32 bg-gray-200 rounded mb-3 flex items-center justify-center">
                      <Video className="w-8 h-8 text-gray-400" />
                    </div>
                    <h4 className="font-medium mb-2">Platform Overview</h4>
                    <p className="text-sm text-gray-600 mb-3">5-minute walkthrough of all features</p>
                    <Button size="sm" variant="outline">
                      Watch Tutorial
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                  
                  <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="w-full h-32 bg-gray-200 rounded mb-3 flex items-center justify-center">
                      <Video className="w-8 h-8 text-gray-400" />
                    </div>
                    <h4 className="font-medium mb-2">Creating Your First Checklist</h4>
                    <p className="text-sm text-gray-600 mb-3">Step-by-step onboarding guide</p>
                    <Button size="sm" variant="outline">
                      Watch Tutorial
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Support */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Live Chat
                </Button>
                
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
                
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Schedule a Call
                </Button>
              </CardContent>
            </Card>

            {/* Support Hours */}
            <Card>
              <CardHeader>
                <CardTitle>Support Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Live Chat:</span>
                    <span className="text-green-600">Online</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Email:</span>
                    <span>24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phone:</span>
                    <span>9 AM - 6 PM PST</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    Monday - Friday (excluding holidays)
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resource Links */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" size="sm" className="w-full justify-start p-2">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Immigration Resources
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start p-2">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Country Guides
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start p-2">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Documentation Checklist
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start p-2">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Community Forum
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}