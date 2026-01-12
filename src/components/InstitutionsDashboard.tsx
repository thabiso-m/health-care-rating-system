'use client';

import { useEffect, useState } from 'react';
import { Star, MapPin, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Institution {
  id: string;
  name: string;
  type: string;
  province: string;
  city: string;
  avgProfessionalism: number | null;
  avgCommunication: number | null;
  avgWaitTime: number | null;
  overallScore: number | null;
  totalRatings: number;
}

const provinces = [
  'ALL',
  'GAUTENG',
  'WESTERN_CAPE',
  'KWAZULU_NATAL',
  'EASTERN_CAPE',
  'FREE_STATE',
  'LIMPOPO',
  'MPUMALANGA',
  'NORTHERN_CAPE',
  'NORTH_WEST',
];

export function InstitutionsDashboard() {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [selectedProvince, setSelectedProvince] = useState('ALL');
  const [sortBy, setSortBy] = useState<'overall' | 'professionalism' | 'communication' | 'waitTime'>('overall');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInstitutions();
  }, [selectedProvince, sortBy]);

  const fetchInstitutions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        ...(selectedProvince !== 'ALL' && { province: selectedProvince }),
        sortBy,
      });
      
      const res = await fetch(`/api/institutions?${params}`);
      const data = await res.json();
      setInstitutions(data);
    } catch (error) {
      console.error('Error fetching institutions:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatProvince = (province: string) => {
    return province.split('_').map(word => 
      word.charAt(0) + word.slice(1).toLowerCase()
    ).join(' ');
  };

  const renderStars = (rating: number | null) => {
    if (!rating) return <span className="text-gray-400">No ratings yet</span>;
    
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= Math.round(rating) 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-medium">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Healthcare Institution Rankings</CardTitle>
          <CardDescription>
            Find the highest-rated hospitals and clinics in South Africa
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Province</label>
              <Select value={selectedProvince} onValueChange={setSelectedProvince}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {provinces.map((province) => (
                    <SelectItem key={province} value={province}>
                      {province === 'ALL' ? 'All Provinces' : formatProvince(province)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Sort By</label>
              <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overall">Overall Rating</SelectItem>
                  <SelectItem value="professionalism">Professionalism</SelectItem>
                  <SelectItem value="communication">Communication</SelectItem>
                  <SelectItem value="waitTime">Wait Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading institutions...</p>
        </div>
      ) : institutions.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No rated institutions found in {selectedProvince === 'ALL' ? 'any province' : formatProvince(selectedProvince)}.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {institutions.map((institution, index) => (
            <Card key={institution.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {/* Rank Badge */}
                  <div className="flex-shrink-0">
                    <div className={`
                      w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold
                      ${index === 0 ? 'bg-yellow-400 text-yellow-900' : 
                        index === 1 ? 'bg-gray-300 text-gray-700' : 
                        index === 2 ? 'bg-orange-400 text-orange-900' : 
                        'bg-blue-100 text-blue-700'}
                    `}>
                      #{index + 1}
                    </div>
                  </div>

                  {/* Institution Details */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold">{institution.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <MapPin className="h-4 w-4" />
                        <span>{institution.city}, {formatProvince(institution.province)}</span>
                        <span className="mx-2">•</span>
                        <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs font-medium">
                          {institution.type}
                        </span>
                      </div>
                    </div>

                    {/* Ratings Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Overall</div>
                        {renderStars(institution.overallScore)}
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Professionalism</div>
                        {renderStars(institution.avgProfessionalism)}
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Communication</div>
                        {renderStars(institution.avgCommunication)}
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Wait Time</div>
                        {renderStars(institution.avgWaitTime)}
                      </div>
                    </div>

                    {/* Rating Count */}
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <TrendingUp className="h-4 w-4" />
                      <span>Based on {institution.totalRatings} patient {institution.totalRatings === 1 ? 'rating' : 'ratings'}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
