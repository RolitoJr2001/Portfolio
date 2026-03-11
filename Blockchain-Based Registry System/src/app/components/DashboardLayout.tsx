import { LogOut, Home, Users, Activity, UserPlus, Menu } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { cn } from '@/app/components/ui/utils';
import { useState } from 'react';
import psaLogo from 'figma:asset/4ae87a8563e3c6481282058b710de6c1d48b4d99.png';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  userRole: 'Admin' | 'LGU';
  userName: string;
  announcements?: string[]; // New optional prop for scrolling announcements
}

export function DashboardLayout({
  children,
  currentPage,
  onNavigate,
  onLogout,
  userRole,
  userName,
  announcements = [] // Default to empty array
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'enumerators', label: 'Manage Enumerators', icon: Users },
    { id: 'activity', label: 'Activity Log', icon: Activity }
  ];

  const lguMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'available', label: 'Available Enumerators', icon: Users },
    { id: 'activity', label: 'Blockchain Ledger', icon: Activity }
  ];

  const menuItems = userRole === 'Admin' ? adminMenuItems : lguMenuItems;

  // Prepare announcement text: Join with separators for scrolling
  const announcementText = announcements.length > 0 ? announcements.join(' | ') : '';

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={cn(
          'bg-blue-900 text-white transition-all duration-300 flex flex-col',
          sidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-blue-800">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center gap-3">
                <img src={psaLogo} alt="PSA" className="w-10 h-10 bg-white rounded-full p-1" />
                <div>
                  <h2 className="font-bold text-lg">ENUMetrics</h2>
                  <p className="text-xs text-blue-300">{userRole} Portal</p>
                </div>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-blue-800"
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                  isActive
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-100 hover:bg-blue-800/50'
                )}
                aria-label={`Navigate to ${item.label}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-blue-800">
          {sidebarOpen && (
            <div className="mb-3">
              <p className="text-xs text-blue-300">Signed in as</p>
              <p className="text-sm font-medium truncate">{userName}</p>
            </div>
          )}
          <Button
            variant="ghost"
            onClick={onLogout}
            className={cn(
              'w-full text-white hover:bg-blue-800',
              !sidebarOpen && 'justify-center'
            )}
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
            {sidebarOpen && <span className="ml-2">Logout</span>}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Announcement Bar - Only for LGU Portal */}
        {userRole === 'LGU' && (
          <div className="bg-blue-600 text-white py-2 overflow-hidden relative">
            <div className="announcement-scroll flex whitespace-nowrap">
              <span className="inline-flex items-center px-8">
                🔔 Welcome to ENUMetrics - Blockchain-Based Enumerator Registry
              </span>
              <span className="inline-flex items-center px-8">
                ⛓️ All transactions are securely recorded on the blockchain
              </span>
              <span className="inline-flex items-center px-8">
                <a href="https://psa.gov.ph/career" className="hover:text-yellow-400">📢 Call for Applicants for Vacant Positions at the Central and Field Offices</a>
              </span>
              <span className="inline-flex items-center px-8">
                <a href="https://psa.gov.ph/content/psa-calendar-releases-2026" className="hover:text-yellow-400">📌 PSA Calendar of Releases for 2026</a>
              </span>
              {/* Duplicate for seamless loop */}
              <span className="inline-flex items-center px-8">
                🔔 Welcome to ENUMetrics - Blockchain-Based Enumerator Registry
              </span>
              <span className="inline-flex items-center px-8">
                ⛓️ All transactions are securely recorded on the blockchain
              </span>
              <span className="inline-flex items-center px-8">
                <a href="https://psa.gov.ph/career" className="hover:text-yellow-400">📢 Call for Applicants for Vacant Positions at the Central and Field Offices</a>
              </span>
              <span className="inline-flex items-center px-8">
                <a href="https://psa.gov.ph/content/psa-calendar-releases-2026" className="hover:text-yellow-400">📌 PSA Calendar of Releases for 2026</a>
              </span>
            </div>
          </div>
        )}

        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {menuItems.find((item) => item.id === currentPage)?.label || 'Dashboard'}
              </h1>
              <p className="text-sm text-gray-600">
                Blockchain-Based Enumerator Registry
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                {userRole}
              </div>
            </div>
          </div>
        </header>



        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>

      {/* Custom CSS for Scrolling Animation */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .announcement-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .announcement-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}