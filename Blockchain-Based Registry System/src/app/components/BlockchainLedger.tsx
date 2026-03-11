import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { BlockchainTransaction } from '@/app/data/mockData';
import { Activity, Shield, Clock } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/app/components/ui/table';
import { Badge } from '@/app/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/app/components/ui/tooltip';

interface BlockchainLedgerProps {
  transactions: BlockchainTransaction[];
  title?: string;
  description?: string;
}

export function BlockchainLedger({
  transactions,
  title = 'Blockchain Activity Ledger',
  description = 'All transactions are cryptographically secured and immutable'
}: BlockchainLedgerProps) {
  const sortedTransactions = [...transactions].sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  );

  const getActionColor = (action: string) => {
    switch (action) {
      case 'Add':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Update':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Recommend':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Hire':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Delete':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRoleColor = (role: string) => {
    return role === 'Admin'
      ? 'bg-red-100 text-red-800 border-red-200'
      : 'bg-indigo-100 text-indigo-800 border-indigo-200';
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-800 font-medium">Total Transactions</span>
              </div>
              <p className="text-2xl font-bold text-blue-900">{transactions.length}</p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-800 font-medium">Latest Block</span>
              </div>
              <p className="text-sm font-medium text-green-900">
                {sortedTransactions[0]
                  ? sortedTransactions[0].timestamp.toLocaleString()
                  : 'No transactions'}
              </p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-purple-800 font-medium">Chain Status</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-purple-900">Verified</span>
              </div>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Enumerator</TableHead>
                  <TableHead>User Role</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Transaction Hash</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      No transactions recorded
                    </TableCell>
                  </TableRow>
                ) : (
                  sortedTransactions.map((tx) => (
                    <TableRow key={tx.id} className="hover:bg-gray-50">
                      <TableCell className="font-mono text-xs">
                        <div>{tx.timestamp.toLocaleDateString()}</div>
                        <div className="text-gray-500">{tx.timestamp.toLocaleTimeString()}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getActionColor(tx.action)}>
                          {tx.action}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{tx.enumeratorName}</div>
                        <div className="text-xs text-gray-500">{tx.enumeratorId}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getRoleColor(tx.userRole)}>
                          {tx.userRole}
                        </Badge>
                        <div className="text-xs text-gray-500 mt-1">{tx.userName}</div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <span className="text-sm text-gray-700">{tx.details}</span>
                      </TableCell>
                      <TableCell>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="font-mono text-xs text-blue-600 cursor-help">
                                {tx.transactionHash.substring(0, 16)}...
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-md">
                              <p className="font-mono text-xs break-all">{tx.transactionHash}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Info */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">🔒 Blockchain Security</p>
                <p className="text-blue-800">
                  All transactions are recorded on an immutable distributed ledger. Each transaction
                  is cryptographically signed and verified by the network, ensuring complete
                  transparency and preventing unauthorized modifications.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}