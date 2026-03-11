import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/app/components/ui/select';
import { Enumerator, SurveyAssignment } from '@/app/data/mockData';
import { capizMunicipalities, surveyTypes } from '@/app/data/capizData';
import { Save, X, Plus, Trash2, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface AdminEnumeratorFormProps {
  enumerator?: Enumerator;
  onSave: (enumerator: Partial<Enumerator>) => void;
  onCancel: () => void;
  loading?: boolean;
}

export function AdminEnumeratorForm({ enumerator, onSave, onCancel, loading }: AdminEnumeratorFormProps) {
  const [formData, setFormData] = useState({
    firstName: enumerator?.firstName || '',
    lastName: enumerator?.lastName || '',
    middleName: enumerator?.middleName || '',
    email: enumerator?.email || '',
    phone: enumerator?.phone || '',
    philSysNumber: enumerator?.philSysNumber || '',
    courseGraduated: enumerator?.courseGraduated || '',
    schoolGraduated: enumerator?.schoolGraduated || '',
    experience: enumerator?.experience || '',
    municipality: enumerator?.municipality || '',
    barangay: enumerator?.barangay || '',
    status: enumerator?.status || 'Available',
    skills: enumerator?.skills || [],
    documentLinks: enumerator?.documentLinks || [],
    assignedSurveys: enumerator?.assignedSurveys || []
  });

  const [newSkill, setNewSkill] = useState('');
  const [newDocLink, setNewDocLink] = useState('');
  const [selectedSurvey, setSelectedSurvey] = useState('');
  const [surveyStartDate, setSurveyStartDate] = useState('');
  const [surveyEndDate, setSurveyEndDate] = useState('');
  const [availableBarangays, setAvailableBarangays] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (formData.municipality) {
      setAvailableBarangays(capizMunicipalities[formData.municipality as keyof typeof capizMunicipalities] || []);
    } else {
      setAvailableBarangays([]);
      setFormData(prev => ({ ...prev, barangay: '' }));
    }
  }, [formData.municipality]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (formData.phone.length !== 11) newErrors.phone = 'Phone must be 11 digits';
    if (!formData.philSysNumber.trim()) newErrors.philSysNumber = 'PhilSys number is required';
    else if (formData.philSysNumber.length !== 16) newErrors.philSysNumber = 'PhilSys must be 16 digits';
    if (!formData.courseGraduated.trim()) newErrors.courseGraduated = 'Course graduated is required';
    if (!formData.schoolGraduated.trim()) newErrors.schoolGraduated = 'School graduated is required';
    if (!formData.experience.trim()) newErrors.experience = 'Experience is required';
    if (!formData.municipality) newErrors.municipality = 'Municipality is required';
    if (!formData.barangay) newErrors.barangay = 'Barangay is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const address = `${formData.barangay}, ${formData.municipality}, Capiz`;
    onSave({ ...formData, address });
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index)
    });
  };

  const addDocLink = () => {
    if (newDocLink.trim()) {
      setFormData({
        ...formData,
        documentLinks: [...formData.documentLinks, newDocLink.trim()]
      });
      setNewDocLink('');
    }
  };

  const removeDocLink = (index: number) => {
    setFormData({
      ...formData,
      documentLinks: formData.documentLinks.filter((_, i) => i !== index)
    });
  };

  const addSurvey = () => {
    if (selectedSurvey && surveyStartDate && surveyEndDate) {
      const newSurvey: SurveyAssignment = {
        id: `survey-${Date.now()}`,
        surveyType: selectedSurvey,
        startDate: surveyStartDate,
        endDate: surveyEndDate
      };

      setFormData({
        ...formData,
        assignedSurveys: [...formData.assignedSurveys, newSurvey]
      });

      setSelectedSurvey('');
      setSurveyStartDate('');
      setSurveyEndDate('');
    }
  };

  const removeSurvey = (index: number) => {
    setFormData({
      ...formData,
      assignedSurveys: formData.assignedSurveys.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="space-y-6">
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle>{enumerator ? 'Edit Enumerator' : 'Add New Enumerator'}</CardTitle>
          <CardDescription>
            {enumerator
              ? 'Update enumerator information. Changes will be recorded on the blockchain.'
              : 'Add a new enumerator to the registry. This action will be recorded on the blockchain.'}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 min-h-0 overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-6" id="enumerator-form">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={errors.firstName ? 'border-red-500' : ''}
                  />
                  {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="middleName">Middle Name</Label>
                  <Input
                    id="middleName"
                    value={formData.middleName}
                    onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={errors.lastName ? 'border-red-500' : ''}
                  />
                  {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={11}
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 11) setFormData({ ...formData, phone: value });
                    }}
                    placeholder="09XXXXXXXXX"
                    className={errors.phone ? 'border-red-500' : ''}
                  />
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                </div>
              </div>

              {/* PhilSys, Municipality & Barangay */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="philsys">PhilSys Number *</Label>
                  <Input
                    id="philsys"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={16}
                    value={formData.philSysNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, philSysNumber: e.target.value.replace(/\D/g, '').slice(0, 16) })
                    }
                    placeholder="Enter 16-digit PhilSys Number"
                    className={errors.philSysNumber ? 'border-red-500' : ''}
                  />
                  {errors.philSysNumber && <p className="text-xs text-red-500">{errors.philSysNumber}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label>Municipality *</Label>
                  <Select value={formData.municipality} onValueChange={(v) => setFormData({ ...formData, municipality: v })}>
                    <SelectTrigger className={errors.municipality ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select municipality" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(capizMunicipalities).map((mun) => (
                        <SelectItem key={mun} value={mun}>{mun}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.municipality && <p className="text-xs text-red-500">{errors.municipality}</p>}
                </div>
                <div className="space-y-2">
                  <Label>Barangay *</Label>
                  <Select
                    value={formData.barangay}
                    onValueChange={(v) => setFormData({ ...formData, barangay: v })}
                    disabled={!formData.municipality}
                  >
                    <SelectTrigger className={errors.barangay ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select barangay" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableBarangays.map((brgy) => (
                        <SelectItem key={brgy} value={brgy}>{brgy}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.barangay && <p className="text-xs text-red-500">{errors.barangay}</p>}
                </div>
              </div>
              
              
              {/* Status Dropdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={formData.status} onValueChange={(v) => setFormData({ ...formData, status: v as 'Available' | 'Recommended' | 'Hired' })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Recommended">Recommended</SelectItem>
                    <SelectItem value="Hired">Hired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            </div>

            {/* Professional Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Professional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="courseGraduated">Course Graduated *</Label>
                  <Input
                    id="courseGraduated"
                    value={formData.courseGraduated}
                    onChange={(e) => setFormData({ ...formData, courseGraduated: e.target.value })}
                    className={errors.courseGraduated ? 'border-red-500' : ''}
                  />
                  {errors.courseGraduated && <p className="text-xs text-red-500">{errors.courseGraduated}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="schoolGraduated">School Graduated *</Label>
                  <Input
                    id="schoolGraduated"
                    value={formData.schoolGraduated}
                    onChange={(e) => setFormData({ ...formData, schoolGraduated: e.target.value })}
                    className={errors.schoolGraduated ? 'border-red-500' : ''}
                  />
                  {errors.schoolGraduated && <p className="text-xs text-red-500">{errors.schoolGraduated}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Experience *</Label>
                <Textarea
                  id="experience"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  rows={3}
                  className={errors.experience ? 'border-red-500' : ''}
                />
                {errors.experience && <p className="text-xs text-red-500">{errors.experience}</p>}
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <Label>Skills</Label>
              <div className="flex gap-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill..."
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <Button type="button" onClick={addSkill} variant="outline"><Plus className="w-4 h-4" /></Button>
              </div>
              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                      <span>{skill}</span>
                      <button type="button" onClick={() => removeSkill(index)} className="hover:text-blue-900">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Document Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">External Documents</h3>
              <div className="space-y-2">
                <Label>Document Links</Label>
                <div className="flex gap-2">
                  <Input
                    value={newDocLink}
                    onChange={(e) => setNewDocLink(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addDocLink())}
                  />
                  <Button type="button" onClick={addDocLink} variant="outline"><Plus className="w-4 h-4" /></Button>
                </div>
                {formData.documentLinks.length > 0 && (
                  <div className="space-y-2 mt-2 max-h-40 overflow-y-auto">
                    {formData.documentLinks.map((link, index) => (
                      <div key={index} className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-md">
                        <span className="flex-1 text-sm text-blue-600 truncate">{link}</span>
                        <button type="button" onClick={() => removeDocLink(index)} className="text-red-600 hover:text-red-800">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            {/* Survey Assignment */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Survey Assignment</h3>
            
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div className="space-y-2">
                  <Label>Survey Type</Label>
                  <Select value={selectedSurvey} onValueChange={setSelectedSurvey}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select survey" />
                    </SelectTrigger>
                    <SelectContent>
                      {surveyTypes.map((survey) => (
                        <SelectItem key={survey} value={survey}>{survey}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={surveyStartDate}
                    onChange={(e) => setSurveyStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={surveyEndDate}
                    onChange={(e) => setSurveyEndDate(e.target.value)}
                  />
                </div>
                <Button 
                  type="button" 
                  onClick={addSurvey}
                  disabled={!selectedSurvey || !surveyStartDate || !surveyEndDate}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Add Survey
                </Button>
              </div>

              {/* Assigned Surveys List */}
              {formData.assignedSurveys.length > 0 && (
                <div className="space-y-2 mt-4">
                  <Label>Assigned Surveys</Label>
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Survey Type</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Start Date</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">End Date</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-600">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {formData.assignedSurveys.map((survey, index) => (
                          <tr key={survey.id} className="border-t">
                            <td className="px-4 py-2 text-sm">{survey.surveyType}</td>
                            <td className="px-4 py-2 text-sm">{new Date(survey.startDate).toLocaleDateString()}</td>
                            <td className="px-4 py-2 text-sm">{new Date(survey.endDate).toLocaleDateString()}</td>
                            <td className="px-4 py-2">
                              <button 
                                type="button"
                                onClick={() => removeSurvey(index)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t">
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {enumerator ? 'Save Changes' : 'Add Enumerator'}
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}