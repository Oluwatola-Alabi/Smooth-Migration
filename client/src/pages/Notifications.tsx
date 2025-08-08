import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Plane, Bell, Mail, MessageSquare, Calendar, AlertCircle } from "lucide-react";

export default function Notifications() {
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
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Notification Settings</h2>
          <p className="text-xl text-gray-600">Manage how you receive updates about your relocation</p>
        </div>

        <div className="space-y-6">
          {/* Email Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                Email Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="task-reminders">Task Reminders</Label>
                  <p className="text-sm text-gray-600">Get email reminders for upcoming checklist items</p>
                </div>
                <Switch id="task-reminders" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="deadline-alerts">Deadline Alerts</Label>
                  <p className="text-sm text-gray-600">Receive alerts for approaching deadlines</p>
                </div>
                <Switch id="deadline-alerts" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="weekly-summary">Weekly Summary</Label>
                  <p className="text-sm text-gray-600">Weekly progress reports and upcoming tasks</p>
                </div>
                <Switch id="weekly-summary" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="service-updates">Service Updates</Label>
                  <p className="text-sm text-gray-600">Updates from recommended service providers</p>
                </div>
                <Switch id="service-updates" />
              </div>
            </CardContent>
          </Card>

          {/* Push Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="w-5 h-5 mr-2" />
                Push Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="urgent-tasks">Urgent Tasks</Label>
                  <p className="text-sm text-gray-600">Immediate notifications for high-priority items</p>
                </div>
                <Switch id="urgent-tasks" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="ai-suggestions">AI Suggestions</Label>
                  <p className="text-sm text-gray-600">Get notified when AI has new recommendations</p>
                </div>
                <Switch id="ai-suggestions" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="travel-updates">Travel Updates</Label>
                  <p className="text-sm text-gray-600">Flight changes, weather alerts, and travel advisories</p>
                </div>
                <Switch id="travel-updates" defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Communication Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Communication Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="marketing-emails">Marketing Emails</Label>
                  <p className="text-sm text-gray-600">Tips, guides, and product updates</p>
                </div>
                <Switch id="marketing-emails" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="partner-offers">Partner Offers</Label>
                  <p className="text-sm text-gray-600">Special deals from our service partners</p>
                </div>
                <Switch id="partner-offers" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="surveys">Feedback Surveys</Label>
                  <p className="text-sm text-gray-600">Help us improve by sharing your experience</p>
                </div>
                <Switch id="surveys" defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Notification Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Notification Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Quiet Hours</Label>
                <p className="text-sm text-gray-600 mb-2">No notifications during these hours</p>
                <div className="flex items-center space-x-4">
                  <input type="time" className="border rounded px-2 py-1" defaultValue="22:00" />
                  <span>to</span>
                  <input type="time" className="border rounded px-2 py-1" defaultValue="08:00" />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="weekend-notifications">Weekend Notifications</Label>
                  <p className="text-sm text-gray-600">Receive notifications on weekends</p>
                </div>
                <Switch id="weekend-notifications" defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Save Settings */}
          <div className="flex justify-center space-x-4">
            <Button size="lg">Save Settings</Button>
            <Button variant="outline" size="lg">Reset to Default</Button>
          </div>

          {/* Important Notice */}
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-amber-900 mb-1">Important</h4>
                  <p className="text-amber-800 text-sm">
                    Critical deadline notifications cannot be disabled to ensure you don't miss 
                    important immigration or documentation deadlines that could affect your relocation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}