import { Link, useLocation } from "wouter";
import { ClipboardCheck, List, Calendar, Users, Bot } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Setup", icon: ClipboardCheck },
    { path: "/checklist", label: "Checklists", icon: List },
    { path: "/timeline", label: "Timeline", icon: Calendar },
    { path: "/services", label: "Services", icon: Users },
    { path: "/ai-assistant", label: "AI Assistant", icon: Bot },
  ];

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {navItems.map((item) => {
            const isActive = location === item.path || 
              (item.path !== "/" && location.startsWith(item.path));
            
            return (
              <Link key={item.path} href={item.path}>
                <div className={`flex items-center py-4 px-2 border-b-2 font-medium transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}>
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
