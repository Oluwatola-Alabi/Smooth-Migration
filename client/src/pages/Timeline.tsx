import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Calendar, Download, ExternalLink } from "lucide-react";
import { format, isBefore, isAfter, addDays } from "date-fns";

export default function Timeline() {
  const { data: travelForms } = useQuery<any[]>({
    queryKey: ["/api/travel-forms"],
  });

  const activeTravelForm = travelForms?.[0];

  const { data: tasks } = useQuery<any[]>({
    queryKey: ["/api/tasks", activeTravelForm?.id],
    enabled: !!activeTravelForm?.id,
  });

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
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">No Timeline Available</h2>
              <p className="text-gray-600 mb-6">
                You need to complete the onboarding process first to generate your timeline.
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

  const allTasks = (tasks || []).sort((a: any, b: any) => 
    new Date(a.dueDate || 0).getTime() - new Date(b.dueDate || 0).getTime()
  );

  const departureDate = activeTravelForm.departureDate ? new Date(activeTravelForm.departureDate) : null;
  const today = new Date();

  // Group tasks by time periods
  const timelineGroups = [
    {
      title: "6 Months Before Departure",
      period: "-6M",
      color: "bg-red-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      tasks: allTasks.filter((task: any) => 
        task.category === 'pre-departure' && 
        task.estimatedDays && 
        Math.abs(task.estimatedDays) >= 150
      )
    },
    {
      title: "3 Months Before Departure", 
      period: "-3M",
      color: "bg-yellow-500",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      tasks: allTasks.filter((task: any) => 
        task.category === 'pre-departure' && 
        task.estimatedDays && 
        Math.abs(task.estimatedDays) < 150 && 
        Math.abs(task.estimatedDays) >= 60
      )
    },
    {
      title: "1 Month Before Departure",
      period: "-1M", 
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      tasks: allTasks.filter((task: any) => 
        task.category === 'pre-departure' && 
        task.estimatedDays && 
        Math.abs(task.estimatedDays) < 60
      )
    },
    {
      title: "Departure Week",
      period: "✈️",
      color: "bg-purple-500",
      bgColor: "bg-purple-50", 
      borderColor: "border-purple-200",
      tasks: allTasks.filter((task: any) => task.category === 'departure')
    },
    {
      title: "Arrival & First Month",
      period: "🏠",
      color: "bg-green-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-200", 
      tasks: allTasks.filter((task: any) => task.category === 'arrival')
    }
  ];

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
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Relocation Timeline</h2>
          <p className="text-xl text-gray-600 mb-6">Visual overview of your migration journey</p>
          
          {departureDate && (
            <div className="bg-white rounded-lg p-4 inline-block shadow-sm">
              <p className="text-gray-600">Departure Date</p>
              <p className="text-2xl font-bold text-primary">
                {format(departureDate, "MMMM dd, yyyy")}
              </p>
              <p className="text-sm text-gray-500">
                {isBefore(departureDate, today) 
                  ? `${Math.abs(Math.ceil((departureDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)))} days ago`
                  : `${Math.ceil((departureDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))} days remaining`
                }
              </p>
            </div>
          )}
        </div>

        <Card className="mb-8">
          <CardContent className="p-6">
            {/* Timeline Visual */}
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 via-yellow-500 via-blue-500 via-purple-500 to-green-500"></div>
              
              {/* Timeline Items */}
              <div className="space-y-8">
                {timelineGroups.map((group, index) => (
                  <div key={index} className="relative flex items-start">
                    <div className={`w-16 h-16 ${group.color} rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10`}>
                      {group.period}
                    </div>
                    <div className={`ml-6 ${group.bgColor} rounded-lg p-6 ${group.borderColor} border flex-1`}>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{group.title}</h3>
                      {group.tasks.length > 0 ? (
                        <div className="space-y-3">
                          {group.tasks.map((task: any) => (
                            <div key={task.id} className="flex items-start">
                              <div className={`w-2 h-2 ${group.color} rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                              <div className="flex-1">
                                <h4 className={`font-medium ${task.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                  {task.title}
                                </h4>
                                {task.description && (
                                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                                )}
                                {task.dueDate && (
                                  <p className="text-xs text-gray-500 mt-1">
                                    Due: {format(new Date(task.dueDate), "MMM dd, yyyy")}
                                  </p>
                                )}
                              </div>
                              {task.isCompleted && (
                                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                  <span className="text-white text-xs">✓</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm">No tasks in this period</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Calendar Integration */}
        <Card>
          <CardHeader>
            <CardTitle>Calendar Integration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Calendar className="w-4 h-4 mr-2" />
                Sync with Google Calendar
                <ExternalLink className="w-3 h-3 ml-1" />
              </Button>
              <Button className="bg-blue-800 hover:bg-blue-900">
                <Calendar className="w-4 h-4 mr-2" />
                Sync with Outlook
                <ExternalLink className="w-3 h-3 ml-1" />
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download .ICS File
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
