import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Enumerator } from '@/app/data/mockData';
import { Eye, Search, Filter, CheckCircle, Users } from 'lucide-react';
import { useState } from 'react';

interface LGUEnumeratorsProps {
  enumerators: Enumerator[];
  onView: (enumerator: Enumerator) => void;
}

export function LGUEnumerators({ enumerators, onView }: LGUEnumeratorsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [experienceFilter, setExperienceFilter] = useState<string>('all');

  const availableEnumerators = enumerators.filter((e) => e.status === 'Available');
  
  const filteredEnumerators = availableEnumerators.filter((enum_) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      enum_.firstName.toLowerCase().includes(term) ||
      enum_.lastName.toLowerCase().includes(term) ||
      enum_.schoolGraduated.toLowerCase().includes(term) ||
      enum_.municipality?.toLowerCase().includes(term) ||
      enum_.barangay?.toLowerCase().includes(term) ||
      enum_.address?.toLowerCase().includes(term) ||
      enum_.assignedSurveys?.some(survey => 
        survey.surveyType.toLowerCase().includes(term)
      );

    if (experienceFilter === 'all') return matchesSearch;

    const years = parseInt(enum_.experience);
    if (experienceFilter === 'junior' && years <= 2) return matchesSearch;
    if (experienceFilter === 'mid' && years >= 3 && years <= 5) return matchesSearch;
    if (experienceFilter === 'senior' && years >= 6) return matchesSearch;

    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Available Enumerators</CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Browse and recommend qualified candidates
              </p>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              {availableEnumerators.length} Available
            </Badge>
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
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Experience</option>
                <option value="junior">Junior (≤2 years)</option>
                <option value="mid">Mid-level (3-5 years)</option>
                <option value="senior">Senior (6+ years)</option>
              </select>
            </div>
          </div>

          {/* Enumerator Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEnumerators.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>No available enumerators found</p>
              </div>
            ) : (
              filteredEnumerators.map((enum_) => (
                <Card
                  key={enum_.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => onView(enum_)}
                >
                  <CardContent className="p-5">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                        <span className="text-xl font-semibold text-blue-600">
                          {enum_.firstName[0]}
                          {enum_.lastName[0]}
                        </span>
                      </div>
                      <h3 className="font-semibold text-lg text-gray-900">
                        {enum_.firstName} {enum_.lastName}
                      </h3>
                      <p className="text-sm text-gray-600">{enum_.schoolGraduated}</p>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Experience</p>
                        <p className="text-sm text-gray-900">{enum_.experience}</p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-1">Location</p>
                        <p className="text-sm text-gray-900">{enum_.address}</p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-2">Skills</p>
                        <div className="flex flex-wrap gap-1">
                          {enum_.skills.slice(0, 3).map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                            >
                              {skill}
                            </span>
                          ))}
                          {enum_.skills.length > 3 && (
                            <span className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded">
                              +{enum_.skills.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Profile
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <div className="mt-6 text-sm text-gray-600">
            Showing {filteredEnumerators.length} of {availableEnumerators.length} available
            enumerators
          </div>
        </CardContent>
      </Card>
    </div>
  );
}