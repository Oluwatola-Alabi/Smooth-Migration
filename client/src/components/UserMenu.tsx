import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { User, Bell, HelpCircle, LogOut } from "lucide-react";
import { Link } from "wouter";

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <div className="flex items-center space-x-4">
        <div className="hidden sm:block text-right">
          <p className="text-sm font-medium text-gray-900">
            {user?.firstName && user?.lastName 
              ? `${user.firstName} ${user.lastName}`
              : user?.email || "User"
            }
          </p>
          <p className="text-xs text-gray-600">Premium Plan</p>
        </div>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 rounded-full border-2 border-gray-200 cursor-pointer hover:border-gray-300 transition-colors overflow-hidden"
        >
          {user?.profileImageUrl ? (
            <img
              src={user.profileImageUrl}
              alt="User profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-primary flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          )}
        </button>

        {isOpen && (
          <div className="absolute right-0 top-12 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
            <div className="py-2">
              <Link href="/profile" onClick={() => setIsOpen(false)}>
                <div className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  Profile Settings
                </div>
              </Link>
              <Link href="/notifications" onClick={() => setIsOpen(false)}>
                <div className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </div>
              </Link>
              <Link href="/help" onClick={() => setIsOpen(false)}>
                <div className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Help & Support
                </div>
              </Link>
              <div className="border-t border-gray-100 my-1"></div>
              <button 
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 flex items-center"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
