import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink, Building, Shield, Truck, Home, GraduationCap, Calculator } from "lucide-react";

interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  country: string;
  website?: string;
  rating: number;
  features: string[];
  isPartner: boolean;
}

interface ServiceCardProps {
  service: Service;
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'banking':
      return Building;
    case 'insurance':
      return Shield;
    case 'shipping':
      return Truck;
    case 'property':
      return Home;
    case 'schools':
      return GraduationCap;
    case 'tax':
      return Calculator;
    default:
      return Building;
  }
};

const getCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case 'banking':
      return 'bg-blue-100 text-blue-600';
    case 'insurance':
      return 'bg-green-100 text-green-600';
    case 'shipping':
      return 'bg-purple-100 text-purple-600';
    case 'property':
      return 'bg-orange-100 text-orange-600';
    case 'schools':
      return 'bg-indigo-100 text-indigo-600';
    case 'tax':
      return 'bg-red-100 text-red-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

const getButtonColor = (category: string) => {
  switch (category.toLowerCase()) {
    case 'banking':
      return 'bg-blue-600 hover:bg-blue-700';
    case 'insurance':
      return 'bg-green-600 hover:bg-green-700';
    case 'shipping':
      return 'bg-purple-600 hover:bg-purple-700';
    case 'property':
      return 'bg-orange-600 hover:bg-orange-700';
    case 'schools':
      return 'bg-indigo-600 hover:bg-indigo-700';
    case 'tax':
      return 'bg-red-600 hover:bg-red-700';
    default:
      return 'bg-primary hover:bg-blue-700';
  }
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = getCategoryIcon(service.category);
  const iconColorClass = getCategoryColor(service.category);
  const buttonColorClass = getButtonColor(service.category);

  const handleGetQuote = () => {
    if (service.website) {
      window.open(service.website, '_blank');
    }
  };

  const getActionText = (category: string) => {
    switch (category.toLowerCase()) {
      case 'banking':
        return 'Get Quote';
      case 'insurance':
        return 'Get Quote';
      case 'shipping':
        return 'Get Quote';
      case 'property':
        return 'Contact Agent';
      case 'schools':
        return 'Book Consultation';
      case 'tax':
        return 'Schedule Call';
      default:
        return 'Get Quote';
    }
  };

  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105">
      <CardContent className="p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 ${iconColorClass.replace('text-', 'bg-').replace('-600', '-100')} rounded-lg flex items-center justify-center`}>
            <Icon className={`w-6 h-6 ${iconColorClass}`} />
          </div>
          {service.isPartner && (
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Partner
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {service.name}
          </h3>
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            {service.description}
          </p>

          {/* Features */}
          <div className="space-y-2 mb-4">
            {service.features.slice(0, 3).map((feature, index) => (
              <div key={index} className="flex items-center text-sm text-gray-600">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Rating and Country */}
          <div className="flex items-center justify-between mb-4 text-sm">
            <div className="flex items-center text-gray-600">
              <Star className="w-4 h-4 text-yellow-500 mr-1 fill-current" />
              <span className="font-medium">{service.rating}/5</span>
              <span className="ml-1">rating</span>
            </div>
            <Badge variant="outline" className="text-xs">
              {service.country}
            </Badge>
          </div>
        </div>

        {/* Action Button */}
        <Button 
          onClick={handleGetQuote}
          className={`w-full ${buttonColorClass} text-white transition-colors`}
          disabled={!service.website}
        >
          {getActionText(service.category)}
          {service.website && <ExternalLink className="w-4 h-4 ml-2" />}
        </Button>
      </CardContent>
    </Card>
  );
}
