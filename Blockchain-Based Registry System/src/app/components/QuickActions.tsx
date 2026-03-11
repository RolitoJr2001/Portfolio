import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { 
  UserPlus, 
  FileText, 
  Download, 
  Search, 
  TrendingUp,
  Users
} from 'lucide-react';

interface QuickActionsProps {
  userRole: 'Admin' | 'LGU';
  onAddEnumerator?: () => void;
  onGenerateReport?: () => void;
  onViewEnumerators?: () => void;
  onViewActivity?: () => void;
}

export function QuickActions({ 
  userRole, 
  onAddEnumerator, 
  onGenerateReport,
  onViewEnumerators,
  onViewActivity
}: QuickActionsProps) {
  
  const adminActions = [
    {
      icon: UserPlus,
      label: 'Add Enumerator',
      description: 'Register new enumerator',
      color: 'bg-blue-500',
      onClick: onAddEnumerator
    },
    {
      icon: FileText,
      label: 'Generate Report',
      description: 'Export enumerator data',
      color: 'bg-green-500',
      onClick: onGenerateReport
    },
    {
      icon: Users,
      label: 'View All',
      description: 'Browse all enumerators',
      color: 'bg-purple-500',
      onClick: onViewEnumerators
    },
    {
      icon: TrendingUp,
      label: 'Activity Log',
      description: 'View blockchain transactions',
      color: 'bg-orange-500',
      onClick: onViewActivity
    }
  ];

  const lguActions = [
    {
      icon: Search,
      label: 'Search Enumerators',
      description: 'Find qualified candidates',
      color: 'bg-blue-500',
      onClick: onViewEnumerators
    },
    {
      icon: Download,
      label: 'Download Reports',
      description: 'Export available data',
      color: 'bg-green-500',
      onClick: onGenerateReport
    },
    {
      icon: TrendingUp,
      label: 'View Ledger',
      description: 'Check blockchain records',
      color: 'bg-purple-500',
      onClick: onViewActivity
    }
  ];

  const actions = userRole === 'Admin' ? adminActions : lguActions;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={action.onClick}
                className="flex flex-col items-start p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-md transition-all group text-left"
              >
                <div className={`${action.color} p-3 rounded-lg mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{action.label}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
