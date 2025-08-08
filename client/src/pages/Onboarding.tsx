import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import { Plane, ArrowRight, ArrowLeft } from "lucide-react";
import { COUNTRIES, SERVICES } from "@/lib/constants";
import { isUnauthorizedError } from "@/lib/authUtils";

const onboardingSchema = z.object({
  departureDate: z.string().min(1, "Departure date is required"),
  originCountry: z.string().min(1, "Origin country is required"),
  destinationCountry: z.string().min(1, "Destination country is required"),
  destinationCity: z.string().optional(),
  purposeOfTravel: z.string().min(1, "Purpose of travel is required"),
  adults: z.number().min(1, "At least 1 adult required"),
  children: z.number().min(0),
  hasPets: z.boolean(),
  selectedServices: z.array(z.string()),
  additionalInfo: z.string().optional(),
});

type OnboardingForm = z.infer<typeof onboardingSchema>;

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<OnboardingForm>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      adults: 1,
      children: 0,
      hasPets: false,
      selectedServices: [],
      additionalInfo: "",
    },
  });

  const createTravelForm = useMutation({
    mutationFn: async (data: OnboardingForm) => {
      const response = await apiRequest("POST", "/api/travel-forms", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/travel-forms"] });
      toast({
        title: "Success!",
        description: "Your personalized relocation plan has been created.",
      });
      setLocation("/checklist");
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
        description: "Failed to create your relocation plan. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: OnboardingForm) => {
    createTravelForm.mutate(data);
  };

  const progress = ((currentStep + 1) / 5) * 100;

  const steps = [
    {
      title: "Basic Information",
      fields: ["departureDate", "adults", "children", "hasPets"],
    },
    {
      title: "Travel Details",
      fields: ["originCountry", "destinationCountry", "destinationCity", "purposeOfTravel"],
    },
    {
      title: "Services Needed",
      fields: ["selectedServices"],
    },
    {
      title: "Additional Information", 
      fields: ["additionalInfo"],
    },
    {
      title: "Review & Generate",
      fields: [],
    },
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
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
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Let's Plan Your Relocation</h2>
          <p className="text-xl text-gray-600">Answer a few questions to create your personalized checklist</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{steps[currentStep].title}</CardTitle>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Progress</span>
                <span>Step {currentStep + 1} of {steps.length}</span>
              </div>
              <Progress value={progress} className="w-full" />
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {/* Step 0: Basic Information */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="departureDate" className="text-lg font-semibold">
                      When is your estimated departure date?
                    </Label>
                    <Input
                      id="departureDate"
                      type="date"
                      className="mt-2"
                      {...form.register("departureDate")}
                    />
                    {form.formState.errors.departureDate && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.departureDate.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="adults" className="text-sm font-medium">
                        Number of Adults
                      </Label>
                      <Input
                        id="adults"
                        type="number"
                        min="1"
                        className="mt-2"
                        {...form.register("adults", { valueAsNumber: true })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="children" className="text-sm font-medium">
                        Number of Children
                      </Label>
                      <Input
                        id="children"
                        type="number"
                        min="0"
                        className="mt-2"
                        {...form.register("children", { valueAsNumber: true })}
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="hasPets"
                      checked={form.watch("hasPets")}
                      onCheckedChange={(checked) => form.setValue("hasPets", !!checked)}
                    />
                    <Label htmlFor="hasPets" className="text-lg">
                      Will you be traveling with pets?
                    </Label>
                  </div>
                </div>
              )}

              {/* Step 1: Travel Details */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="originCountry" className="text-lg font-semibold">
                      Country of Origin
                    </Label>
                    <Select onValueChange={(value) => form.setValue("originCountry", value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select your current country" />
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRIES.map((country: string) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.originCountry && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.originCountry.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="destinationCountry" className="text-lg font-semibold">
                      Destination Country
                    </Label>
                    <Select onValueChange={(value) => form.setValue("destinationCountry", value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select destination country" />
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRIES.map((country: string) => (
                          <SelectItem key={country} value={country}>
                            {country}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.destinationCountry && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.destinationCountry.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="destinationCity" className="text-sm font-medium">
                      Destination City (Optional)
                    </Label>
                    <Input
                      id="destinationCity"
                      className="mt-2"
                      placeholder="e.g., Toronto, Sydney, London"
                      {...form.register("destinationCity")}
                    />
                  </div>

                  <div>
                    <Label htmlFor="purposeOfTravel" className="text-lg font-semibold">
                      Purpose of Travel
                    </Label>
                    <Select onValueChange={(value) => form.setValue("purposeOfTravel", value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select purpose" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="work">Work</SelectItem>
                        <SelectItem value="study">Study</SelectItem>
                        <SelectItem value="family">Family</SelectItem>
                        <SelectItem value="retirement">Retirement</SelectItem>
                        <SelectItem value="personal">Personal</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.purposeOfTravel && (
                      <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.purposeOfTravel.message}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Services */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <Label className="text-lg font-semibold mb-4 block">
                      What services do you need assistance with?
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {SERVICES.map((service: string) => (
                        <div key={service} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                          <Checkbox
                            id={service}
                            checked={form.watch("selectedServices").includes(service)}
                            onCheckedChange={(checked) => {
                              const current = form.watch("selectedServices");
                              if (checked) {
                                form.setValue("selectedServices", [...current, service]);
                              } else {
                                form.setValue("selectedServices", current.filter(s => s !== service));
                              }
                            }}
                          />
                          <Label htmlFor={service} className="cursor-pointer">
                            {service}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Additional Information */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="additionalInfo" className="text-lg font-semibold">
                      Any additional information or special requirements?
                    </Label>
                    <p className="text-sm text-gray-600 mt-1 mb-3">
                      Tell us about any specific needs, concerns, or circumstances that might affect your relocation.
                    </p>
                    <textarea
                      id="additionalInfo"
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="e.g., Medical conditions, school preferences, timeline constraints..."
                      {...form.register("additionalInfo")}
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Review */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4">Review Your Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <strong>Departure:</strong> {form.watch("departureDate")}
                      </div>
                      <div>
                        <strong>Travelers:</strong> {form.watch("adults")} adult(s), {form.watch("children")} child(ren)
                      </div>
                      <div>
                        <strong>From:</strong> {form.watch("originCountry")}
                      </div>
                      <div>
                        <strong>To:</strong> {form.watch("destinationCountry")}
                        {form.watch("destinationCity") && ` (${form.watch("destinationCity")})`}
                      </div>
                      <div>
                        <strong>Purpose:</strong> {form.watch("purposeOfTravel")}
                      </div>
                      <div>
                        <strong>Pets:</strong> {form.watch("hasPets") ? "Yes" : "No"}
                      </div>
                    </div>
                    {form.watch("selectedServices").length > 0 && (
                      <div className="mt-4">
                        <strong>Services:</strong>
                        <ul className="list-disc list-inside mt-2 text-sm">
                          {form.watch("selectedServices").map((service) => (
                            <li key={service}>{service}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <p className="text-blue-800 text-sm">
                      ✅ Your personalized checklist will be generated using AI based on your specific requirements.
                      This includes country-specific tasks, timeline calculations, and service recommendations.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>

                {currentStep < steps.length - 1 ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    disabled={createTravelForm.isPending}
                    className="bg-primary hover:bg-blue-700"
                  >
                    {createTravelForm.isPending ? "Generating..." : "Generate My Checklist"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
