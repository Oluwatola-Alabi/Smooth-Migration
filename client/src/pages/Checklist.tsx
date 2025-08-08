import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import TaskItem from "@/components/TaskItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, CheckCircle, Clock, AlertTriangle, Download, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";

export default function Checklist() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: travelForms, error: formsError } = useQuery<any[]>({
    queryKey: ["/api/travel-forms"],
  });

  const activeTravelForm = travelForms?.[0];

  const { data: tasks, error: tasksError } = useQuery<any[]>({
    queryKey: ["/api/tasks", activeTravelForm?.id],
    enabled: !!activeTravelForm?.id,
  });

  const updateTask = useMutation({
    mutationFn: async ({ taskId, updates }: { taskId: string; updates: any }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${taskId}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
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
        description: "Failed to update task",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (formsError && isUnauthorizedError(formsError)) {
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
  }, [formsError, toast]);

  if (!activeTravelForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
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

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8 text-center">
              <CheckCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">No Checklist Available</h2>
              <p className="text-gray-600 mb-6">
                You need to complete the onboarding process first to generate your personalized checklist.
              </p>
              <Button onClick={() => window.location.href = "/onboarding"}>
                Start Onboarding
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const allTasks = tasks || [];
  const preDepartureTasks = allTasks.filter((task: any) => task.category === 'pre-departure');
  const departureTasks = allTasks.filter((task: any) => task.category === 'departure');
  const arrivalTasks = allTasks.filter((task: any) => task.category === 'arrival');

  const completedTasks = allTasks.filter((task: any) => task.isCompleted);
  const activeTasks = allTasks.filter((task: any) => !task.isCompleted);
  const overdueTasks = activeTasks.filter((task: any) => 
    task.dueDate && new Date(task.dueDate) < new Date()
  );

  const handleTaskToggle = (taskId: string, completed: boolean) => {
    updateTask.mutate({
      taskId,
      updates: { isCompleted: completed }
    });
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Personalized Relocation Checklist</h2>
              <p className="text-gray-600">
                Moving from {activeTravelForm.originCountry} to {activeTravelForm.destinationCountry}
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" size="sm">
                <Mail className="w-4 h-4 mr-2" />
                Email Checklist
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600 mb-1">{completedTasks.length}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-1">{activeTasks.length}</div>
                <div className="text-sm text-gray-600">In Progress</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div className="text-2xl font-bold text-red-600 mb-1">{overdueTasks.length}</div>
                <div className="text-sm text-gray-600">Overdue</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Checklist Categories */}
        <div className="space-y-8">
          {/* Pre-Departure Checklist */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl text-gray-900">Pre-Departure Checklist</CardTitle>
                  <p className="text-gray-600 mt-1">Complete these tasks before you leave</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {preDepartureTasks.filter((task: any) => task.isCompleted).length}/{preDepartureTasks.length}
                  </div>
                  <div className="text-sm text-gray-600">tasks completed</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {preDepartureTasks.map((task: any) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleTaskToggle}
                    isLoading={updateTask.isPending}
                  />
                ))}
                {preDepartureTasks.length === 0 && (
                  <p className="text-gray-500 text-center py-8">No pre-departure tasks available.</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Departure Checklist */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl text-gray-900">Departure Checklist</CardTitle>
                  <p className="text-gray-600 mt-1">Last-minute tasks for departure week</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {departureTasks.filter((task: any) => task.isCompleted).length}/{departureTasks.length}
                  </div>
                  <div className="text-sm text-gray-600">tasks completed</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departureTasks.map((task: any) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleTaskToggle}
                    isLoading={updateTask.isPending}
                  />
                ))}
                {departureTasks.length === 0 && (
                  <p className="text-gray-500 text-center py-8">No departure tasks available.</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Arrival Checklist */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl text-gray-900">Arrival Checklist</CardTitle>
                  <p className="text-gray-600 mt-1">Essential tasks for your first weeks</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {arrivalTasks.filter((task: any) => task.isCompleted).length}/{arrivalTasks.length}
                  </div>
                  <div className="text-sm text-gray-600">tasks completed</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {arrivalTasks.map((task: any) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleTaskToggle}
                    isLoading={updateTask.isPending}
                  />
                ))}
                {arrivalTasks.length === 0 && (
                  <p className="text-gray-500 text-center py-8">No arrival tasks available.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
