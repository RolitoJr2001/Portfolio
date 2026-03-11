import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/app/components/ui/dialog';
import { Enumerator } from '@/app/data/mockData';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  FileText,
  ExternalLink,
  ThumbsUp,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { useState } from 'react';

interface EnumeratorProfileProps {
  enumerator: Enumerator;
  onBack: () => void;
  onRecommend?: (enumerator: Enumerator) => void;
  userRole: 'Admin' | 'LGU';
  loading?: boolean;
}

export function EnumeratorProfile({
  enumerator,
  onBack,
  onRecommend,
  userRole,
  loading
}: EnumeratorProfileProps) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [recommended, setRecommended] = useState(false);

  const handleRecommend = () => {
    if (onRecommend) {
      onRecommend(enumerator);
      setRecommended(true);
      setShowConfirmDialog(false);
    }
  };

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
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack} className="mb-4">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-blue-600">
                  {enumerator.firstName[0]}
                  {enumerator.lastName[0]}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {enumerator.firstName} {enumerator.middleName} {enumerator.lastName}
                  </h1>
                  <Badge variant="outline" className={getStatusColor(enumerator.status)}>
                    {enumerator.status}
                  </Badge>
                </div>
                {userRole === 'LGU' && enumerator.status === 'Available' && !recommended && (
                  <Button
                    onClick={() => setShowConfirmDialog(true)}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    Recommend
                  </Button>
                )}
                {recommended && (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Recommended</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">{enumerator.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">{enumerator.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">{enumerator.address}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <GraduationCap className="w-5 h-5 text-gray-400" />
                  <span className="text-sm">{enumerator.schoolGraduated}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Professional Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Experience */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              Experience
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">{enumerator.experience}</p>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Skills & Competencies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {enumerator.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Documents & Certifications
          </CardTitle>
          <CardDescription>External links to supporting documents</CardDescription>
        </CardHeader>
        <CardContent>
          {enumerator.documentLinks.length === 0 ? (
            <p className="text-sm text-gray-500">No documents available</p>
          ) : (
            <div className="space-y-2">
              {enumerator.documentLinks.map((link, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200">
                      <FileText className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm text-blue-600 font-medium truncate max-w-md">
                      {link}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                </a>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>Registry Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Enumerator ID</p>
              <p className="font-mono text-sm text-gray-900">{enumerator.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Current Status</p>
              <Badge variant="outline" className={getStatusColor(enumerator.status)}>
                {enumerator.status}
              </Badge>
            </div>
            {enumerator.philSysNumber && (
              <div>
                <p className="text-sm text-gray-500 mb-1">PhilSys Number</p>
                <p className="font-mono text-sm text-gray-900">{enumerator.philSysNumber}</p>
              </div>
            )}
            {enumerator.courseGraduated && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Course Graduated</p>
                <p className="text-sm text-gray-900">{enumerator.courseGraduated}</p>
              </div>
            )}
            {enumerator.municipality && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Municipality</p>
                <p className="text-sm text-gray-900">{enumerator.municipality}</p>
              </div>
            )}
            {enumerator.barangay && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Barangay</p>
                <p className="text-sm text-gray-900">{enumerator.barangay}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Survey Assignments */}
      {enumerator.assignedSurveys && enumerator.assignedSurveys.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Survey Assignments</CardTitle>
            <CardDescription>Current and upcoming survey assignments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {enumerator.assignedSurveys.map((survey, index) => (
                <div key={survey.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{survey.surveyType}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {new Date(survey.startDate).toLocaleDateString()} - {new Date(survey.endDate).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      Assigned
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Recommend Enumerator</DialogTitle>
            <DialogDescription>
              Are you sure you want to recommend{' '}
              <strong>
                {enumerator.firstName} {enumerator.lastName}
              </strong>{' '}
              for hiring? This action will be recorded on the blockchain.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>Note:</strong> Once submitted, this recommendation will be permanently
                recorded in the blockchain ledger and visible to administrators.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRecommend} className="bg-orange-600 hover:bg-orange-700" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Confirm Recommendation
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}