import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Users, UserCheck, UserPlus, TrendingUp } from 'lucide-react';
import { BlockchainTransaction, Enumerator } from '@/app/data/mockData';
import { QuickActions } from '@/app/components/QuickActions';

interface AdminDashboardProps {
  enumerators: Enumerator[];
  transactions: BlockchainTransaction[];
  onAddEnumerator?: () => void;
  onGenerateReport?: () => void;
  onViewEnumerators?: () => void;
  onViewActivity?: () => void;
}

export function AdminDashboard({ 
  enumerators, 
  transactions,
  onAddEnumerator,
  onGenerateReport,
  onViewEnumerators,
  onViewActivity
}: AdminDashboardProps) {
  const stats = {
    total: enumerators.length,
    available: enumerators.filter((e) => e.status === 'Available').length,
    recommended: enumerators.filter((e) => e.status === 'Recommended').length,
    hired: enumerators.filter((e) => e.status === 'Hired').length
  };

  // Sort transactions by timestamp (most recent first) and take the latest 5
  const recentTransactions = [...transactions]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Enumerators
            </CardTitle>
            <Users className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
            <p className="text-xs text-gray-500 mt-1">Registered in system</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Available
            </CardTitle>
            <UserPlus className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.available}</div>
            <p className="text-xs text-gray-500 mt-1">Ready for assignment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Recommended
            </CardTitle>
            <TrendingUp className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.recommended}</div>
            <p className="text-xs text-gray-500 mt-1">By LGU partners</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Hired
            </CardTitle>
            <UserCheck className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.hired}</div>
            <p className="text-xs text-gray-500 mt-1">Currently employed</p>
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
                      <p className="font-medium text-gray-900">
                        {tx.action} Enumerator
                      </p>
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
        userRole="Admin"
        onAddEnumerator={onAddEnumerator}
        onGenerateReport={onGenerateReport}
        onViewEnumerators={onViewEnumerators}
        onViewActivity={onViewActivity}
      />

      {/* System Info */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <CardDescription>Blockchain network health</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Network Status</span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-green-600">Active</span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Total Transactions</span>
            <span className="text-sm font-medium text-gray-900">{transactions.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Last Block</span>
            <span className="text-sm font-medium text-gray-900">
              {new Date().toLocaleTimeString()}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
