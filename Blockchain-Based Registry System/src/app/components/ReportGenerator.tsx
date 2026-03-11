import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/app/components/ui/select';
import { Enumerator } from '@/app/data/mockData';
import { Download, FileText, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface ReportGeneratorProps {
  enumerators: Enumerator[];
  onClose: () => void;
}

export function ReportGenerator({ enumerators, onClose }: ReportGeneratorProps) {
  const [reportType, setReportType] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [municipalityFilter, setMunicipalityFilter] = useState('all');

  const generateCSV = () => {
    let filteredData = enumerators;

    // Apply filters
    if (statusFilter !== 'all') {
      filteredData = filteredData.filter(e => e.status === statusFilter);
    }
    if (municipalityFilter !== 'all') {
      filteredData = filteredData.filter(e => e.municipality === municipalityFilter);
    }

    if (filteredData.length === 0) {
      toast.error('No data to export with current filters');
      return;
    }

    // CSV headers based on report type
    let headers: string[] = [];
    let rows: string[][] = [];

    if (reportType === 'all') {
      headers = [
        'ID',
        'Last Name',
        'First Name',
        'Middle Name',
        'PhilSys Number',
        'Email',
        'Phone',
        'Municipality',
        'Barangay',
        'Course Graduated',
        'School Graduated',
        'Experience',
        'Status',
        'Skills',
        'Assigned Surveys'
      ];

      rows = filteredData.map(e => [
        e.id,
        e.lastName,
        e.firstName,
        e.middleName,
        e.philSysNumber || '',
        e.email,
        e.phone,
        e.municipality || '',
        e.barangay || '',
        e.courseGraduated || '',
        e.schoolGraduated,
        e.experience,
        e.status,
        e.skills.join('; '),
        (e.assignedSurveys || []).map(s => s.surveyType).join('; ')
      ]);
    } else if (reportType === 'summary') {
      headers = [
        'Last Name',
        'First Name',
        'Municipality',
        'Status',
        'Experience',
        'Phone'
      ];

      rows = filteredData.map(e => [
        e.lastName,
        e.firstName,
        e.municipality || '',
        e.status,
        e.experience,
        e.phone
      ]);
    } else if (reportType === 'contact') {
      headers = [
        'Full Name',
        'Email',
        'Phone',
        'Municipality',
        'Barangay',
        'Status'
      ];

      rows = filteredData.map(e => [
        `${e.firstName} ${e.middleName} ${e.lastName}`,
        e.email,
        e.phone,
        e.municipality || '',
        e.barangay || '',
        e.status
      ]);
    }

    // Create CSV content
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    const timestamp = new Date().toISOString().split('T')[0];
    
    link.setAttribute('href', url);
    link.setAttribute('download', `enumerator_report_${reportType}_${timestamp}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success(`Report generated successfully (${filteredData.length} records)`);
  };

  const generatePDF = () => {
    toast.info('PDF generation coming soon! Use CSV export for now.');
  };

  const uniqueMunicipalities = Array.from(
    new Set(enumerators.filter(e => e.municipality).map(e => e.municipality))
  ).sort();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Generate Report</CardTitle>
              <CardDescription>
                Export enumerator data in various formats
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Report Type Selection */}
          <div className="space-y-2">
            <Label>Report Type</Label>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Complete Report (All Fields)</SelectItem>
                <SelectItem value="summary">Summary Report</SelectItem>
                <SelectItem value="contact">Contact Information</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500">
              {reportType === 'all' && 'Includes all enumerator information'}
              {reportType === 'summary' && 'Basic information and status'}
              {reportType === 'contact' && 'Contact details only'}
            </p>
          </div>

          {/* Filters */}
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-sm">Filters</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Recommended">Recommended</SelectItem>
                    <SelectItem value="Hired">Hired</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Municipality</Label>
                <Select value={municipalityFilter} onValueChange={setMunicipalityFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Municipalities</SelectItem>
                    {uniqueMunicipalities.map(mun => (
                      <SelectItem key={mun} value={mun!}>{mun}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="space-y-3">
            <Label>Export Format</Label>
            <div className="flex gap-3">
              <Button 
                onClick={generateCSV}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Export as CSV
              </Button>
              <Button 
                onClick={generatePDF}
                variant="outline"
                className="flex-1"
              >
                <FileText className="w-4 h-4 mr-2" />
                Export as PDF
              </Button>
            </div>
          </div>

          {/* Info */}
          <div className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded-md p-3">
            <strong>Total records:</strong> {enumerators.length}
            {statusFilter !== 'all' && (
              <span className="ml-2">
                • <strong>Status:</strong> {statusFilter}
              </span>
            )}
            {municipalityFilter !== 'all' && (
              <span className="ml-2">
                • <strong>Municipality:</strong> {municipalityFilter}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
