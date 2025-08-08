import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, CheckCircle, Clock, AlertTriangle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Home() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: travelForms, error } = useQuery<any[]>({
    queryKey: ["/api/travel-forms"],
    enabled: !!user,
  });

  const { data: recentTasks } = useQuery<any[]>({
    queryKey: ["/api/tasks", travelForms?.[0]?.id],
    enabled: !!travelForms?.[0]?.id,
  });

  useEffect(() => {
    if (error && isUnauthorizedError(error)) {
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
  }, [error, toast]);

  if (isLoading) {
    return <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-xl">Loading...</div>
    </div>;
  }

  const hasActiveForm = travelForms && travelForms.length > 0;
  const activeTasks = recentTasks?.filter((task: any) => !task.isCompleted) || [];
  const completedTasks = recentTasks?.filter((task: any) => task.isCompleted) || [];
  const overdueTasks = activeTasks.filter((task: any) => 
    task.dueDate && new Date(task.dueDate) < new Date()
  );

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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName || 'Traveler'}!
          </h2>
          <p className="text-xl text-gray-600">
            {hasActiveForm 
              ? "Here's your relocation progress overview" 
              : "Ready to start planning your international move?"
            }
          </p>
        </div>

        {!hasActiveForm ? (
          /* No Active Form - Onboarding CTA */
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Plane className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Let's Plan Your Relocation
              </h3>
              <p className="text-gray-600 mb-6">
                Answer a few questions to create your personalized checklist and timeline
              </p>
              <Link to="/onboarding">
                <Button size="lg" className="bg-primary hover:bg-blue-700">
                  Start Planning <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          /* Active Form - Dashboard */
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Progress Overview */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">
                        {completedTasks.length}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Completed
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        {activeTasks.length}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center justify-center">
                        <Clock className="w-4 h-4 mr-1" />
                        In Progress
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-600 mb-2">
                        {overdueTasks.length}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center justify-center">
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        Overdue
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Tasks */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Upcoming Tasks</CardTitle>
                  <Link to="/checklist">
                    <Button variant="outline" size="sm">
                      View All <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {activeTasks.slice(0, 5).map((task: any) => (
                      <div key={task.id} className={`p-3 rounded-lg border ${
                        overdueTasks.includes(task) ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'
                      }`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">{task.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            task.priority === 'high' ? 'bg-red-100 text-red-800' :
                            task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                        {task.dueDate && (
                          <div className="text-xs text-gray-500 mt-2">
                            Due: {new Date(task.dueDate).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    ))}
                    {activeTasks.length === 0 && (
                      <p className="text-gray-500 text-center py-4">
                        Great! No pending tasks right now.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link to="/checklist">
                    <Button variant="outline" className="w-full justify-start">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      View Checklists
                    </Button>
                  </Link>
                  <Link to="/timeline">
                    <Button variant="outline" className="w-full justify-start">
                      <Clock className="w-4 h-4 mr-2" />
                      Timeline View
                    </Button>
                  </Link>
                  <Link to="/services">
                    <Button variant="outline" className="w-full justify-start">
                      <ArrowRight className="w-4 h-4 mr-2" />
                      Find Services
                    </Button>
                  </Link>
                  <Link to="/ai-assistant">
                    <Button variant="outline" className="w-full justify-start">
                      <Plane className="w-4 h-4 mr-2" />
                      AI Assistant
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {travelForms?.[0] && (
                <Card>
                  <CardHeader>
                    <CardTitle>Your Move</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-600">From:</span> {travelForms[0].originCountry}
                      </div>
                      <div>
                        <span className="text-gray-600">To:</span> {travelForms[0].destinationCountry}
                      </div>
                      <div>
                        <span className="text-gray-600">Departure:</span> {
                          travelForms[0].departureDate 
                            ? new Date(travelForms[0].departureDate).toLocaleDateString()
                            : 'Not set'
                        }
                      </div>
                      <div>
                        <span className="text-gray-600">Purpose:</span> {travelForms[0].purposeOfTravel}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
