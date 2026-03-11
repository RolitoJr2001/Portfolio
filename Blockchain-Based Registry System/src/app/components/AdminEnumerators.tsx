import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/app/components/ui/table';
import { Enumerator } from '@/app/data/mockData';
import { Plus, Pencil, Eye, Search, Filter, Trash, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface AdminEnumeratorsProps {
  enumerators: Enumerator[];
  onAdd: () => void;
  onEdit: (enumerator: Enumerator) => void;
  onView: (enumerator: Enumerator) => void;
  onDelete: (id: string) => void;
  loading?: boolean;
}

export function AdminEnumerators({ enumerators, onAdd, onEdit, onView, onDelete, loading }: AdminEnumeratorsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredEnumerators = enumerators.filter((enum_) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      enum_.firstName.toLowerCase().includes(term) ||
      enum_.lastName.toLowerCase().includes(term) ||
      enum_.middleName?.toLowerCase().includes(term) ||
      enum_.schoolGraduated.toLowerCase().includes(term) ||
      enum_.municipality?.toLowerCase().includes(term) ||
      enum_.barangay?.toLowerCase().includes(term) ||
      enum_.address?.toLowerCase().includes(term) ||
      enum_.assignedSurveys?.some(survey => 
        survey.surveyType.toLowerCase().includes(term)
      );
    
    const matchesStatus = statusFilter === 'all' || enum_.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Recommended':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Hired':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Enumerator Registry</CardTitle>
            <Button onClick={onAdd} className="bg-blue-600 hover:bg-blue-700" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Enumerator
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name, school, survey type, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="Available">Available</option>
                <option value="Recommended">Recommended</option>
                <option value="Hired">Hired</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>Last Name</TableHead>
                  <TableHead>First Name</TableHead>
                  <TableHead>Middle Name</TableHead>
                  <TableHead>School Graduated</TableHead>
                  <TableHead>Experience</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEnumerators.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      No enumerators found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredEnumerators.map((enum_) => (
                    <TableRow key={enum_.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{enum_.lastName}</TableCell>
                      <TableCell>{enum_.firstName}</TableCell>
                      <TableCell>{enum_.middleName}</TableCell>
                      <TableCell className="max-w-xs truncate">
                        {enum_.schoolGraduated}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {enum_.experience}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {enum_.address}
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(enum_.status)}>
                          {enum_.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onView(enum_)}
                            className="hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit(enum_)}
                            className="hover:bg-gray-100"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const confirmDelete = window.confirm(`Are you sure you want to delete ${enum_.firstName} ${enum_.lastName}?`);
                              if (confirmDelete) {onDelete(enum_.id);}}} className="hover:bg-red-50 hover:text-red-600">
                            <Trash className="w-4 h-4" />
                          </Button>
                          
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredEnumerators.length} of {enumerators.length} enumerators
          </div>
        </CardContent>
      </Card>
    </div>
  );
}