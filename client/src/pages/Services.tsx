import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import UserMenu from "@/components/UserMenu";
import ServiceCard from "@/components/ServiceCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plane, Search } from "lucide-react";
import { useState } from "react";

// Mock services data - in production this would come from the API
const MOCK_SERVICES = [
  {
    id: "1",
    name: "TD Bank Canada",
    description: "New immigrant banking packages with no monthly fees for the first year.",
    category: "banking",
    country: "Canada",
    website: "https://td.com",
    rating: 5,
    features: ["No setup fees", "24/7 support", "New immigrant friendly"],
    isPartner: true
  },
  {
    id: "2", 
    name: "Manulife Insurance",
    description: "Comprehensive health and travel insurance for new residents.",
    category: "insurance",
    country: "Canada",
    website: "https://manulife.com",
    rating: 5,
    features: ["Health insurance", "Travel coverage", "24/7 support"],
    isPartner: true
  },
  {
    id: "3",
    name: "Global Moving Co",
    description: "International shipping and customs handling for household goods.",
    category: "shipping",
    country: "International", 
    website: "https://globalmovingco.com",
    rating: 5,
    features: ["Door-to-door service", "Customs handling", "Tracking"],
    isPartner: true
  },
  {
    id: "4",
    name: "Royal LePage",
    description: "Trusted real estate services for buying, selling, and renting.",
    category: "property",
    country: "Canada",
    website: "https://royallepage.ca",
    rating: 5,
    features: ["Nationwide coverage", "Expert agents", "Market insights"],
    isPartner: true
  },
  {
    id: "5",
    name: "Education Advisors",
    description: "School placement and educational guidance for children of all ages.",
    category: "schools",
    country: "Canada",
    website: "https://educationadvisors.ca",
    rating: 5,
    features: ["Expert consultants", "School placement", "All ages"],
    isPartner: true
  },
  {
    id: "6",
    name: "Cross-Border Tax Pro",
    description: "Specialized tax advice for international relocations and dual residency.",
    category: "tax",
    country: "International",
    website: "https://crossbordertax.com",
    rating: 5,
    features: ["CPA certified", "International expertise", "Dual residency"],
    isPartner: true
  }
];

export default function Services() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");

  const { data: travelForms } = useQuery<any[]>({
    queryKey: ["/api/travel-forms"],
  });

  const activeTravelForm = travelForms?.[0];

  // Filter services based on search criteria
  const filteredServices = MOCK_SERVICES.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || selectedCategory === "all" || service.category === selectedCategory;
    const matchesCountry = !selectedCountry || selectedCountry === "all" || service.country === selectedCountry || service.country === "International";
    
    return matchesSearch && matchesCategory && matchesCountry;
  });

  const categories = Array.from(new Set(MOCK_SERVICES.map(s => s.category)));
  const countries = Array.from(new Set(MOCK_SERVICES.map(s => s.country)));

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
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Recommended Services</h2>
          <p className="text-xl text-gray-600">Trusted partners to help with your relocation</p>
          {activeTravelForm && (
            <p className="text-gray-600 mt-2">
              Services for your move to {activeTravelForm.destinationCountry}
            </p>
          )}
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger>
                  <SelectValue placeholder="All Countries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Services Found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search terms or filters to find the services you need.
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setSelectedCountry("all");
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Partner Notice */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-start">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-white text-sm font-bold">i</span>
              </div>
              <div>
                <h4 className="font-semibold text-blue-900 mb-2">Partner Services</h4>
                <p className="text-blue-800">
                  The services listed here are trusted partners of Smooth Migration. While we recommend 
                  these providers based on their quality and reliability, we encourage you to research 
                  and compare options to find what works best for your specific needs.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
