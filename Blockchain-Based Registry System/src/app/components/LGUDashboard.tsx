import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Users, UserCheck, TrendingUp } from 'lucide-react';
import { BlockchainTransaction, Enumerator } from '@/app/data/mockData';
import { QuickActions } from '@/app/components/QuickActions';

interface LGUDashboardProps {
  enumerators: Enumerator[];
  transactions: BlockchainTransaction[];
  onGenerateReport?: () => void;
  onViewEnumerators?: () => void;
  onViewActivity?: () => void;
}

export function LGUDashboard({ 
  enumerators, 
  transactions,
  onGenerateReport,
  onViewEnumerators,
  onViewActivity
}: LGUDashboardProps) {
  const availableEnumerators = enumerators.filter((e) => e.status === 'Available');
  const recommendedByLGU = transactions.filter(
    (tx) => tx.action === 'Recommend' && tx.userRole === 'LGU'
  ).length;

  // Sort transactions by timestamp (most recent first) and take the latest 5
  const recentTransactions = [...transactions]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Available Enumerators
            </CardTitle>
            <Users className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{availableEnumerators.length}</div>
            <p className="text-xs text-gray-500 mt-1">Ready for recommendation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Your Recommendations
            </CardTitle>
            <TrendingUp className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{recommendedByLGU}</div>
            <p className="text-xs text-gray-500 mt-1">Submitted to admin</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total in Registry</CardTitle>
            <UserCheck className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{enumerators.length}</div>
            <p className="text-xs text-gray-500 mt-1">Active enumerators</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Blockchain Activity</CardTitle>
          <CardDescription>Latest transactions recorded on the blockchain</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div
                  className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    tx.action === 'Add'
                      ? 'bg-blue-500'
                      : tx.action === 'Recommend'
                      ? 'bg-orange-500'
                      : tx.action === 'Hire'
                      ? 'bg-green-500'
                      : tx.action === 'Delete'
                      ? 'bg-red-500'
                      : 'bg-gray-500'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-gray-900">{tx.action} Enumerator</p>
                      <p className="text-sm text-gray-600">{tx.enumeratorName}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        <span className="font-medium">{tx.userRole}</span> • {tx.userName}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{tx.details}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                        tx.userRole === 'Admin' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {tx.userRole}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        {tx.timestamp.toLocaleDateString()} {tx.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 font-mono truncate">
                    TX: {tx.transactionHash.substring(0, 40)}...
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Component */}
      <QuickActions
        userRole="LGU"
        onGenerateReport={onGenerateReport}
        onViewEnumerators={onViewEnumerators}
        onViewActivity={onViewActivity}
      />

      {/* System Info */}
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
          <CardDescription>Your LGU portal access details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Portal Status</span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-green-600">Active</span>
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Total Transactions</span>
            <span className="text-sm font-medium text-gray-900">{transactions.length}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Last Updated</span>
            <span className="text-sm font-medium text-gray-900">
              {new Date().toLocaleTimeString()}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
