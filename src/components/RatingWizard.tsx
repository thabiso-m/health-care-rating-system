'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

interface Professional {
  id: string;
  fullName: string;
  title: string;
  specialization?: string;
}

interface Institution {
  id: string;
  name: string;
  type: string;
  province: string;
  city: string;
}

export function RatingWizard() {
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [selectedInstitution, setSelectedInstitution] = useState<Institution | null>(null);
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  
  // Rating values (1-5)
  const [professionalismRating, setProfessionalismRating] = useState([3]);
  const [communicationRating, setCommunicationRating] = useState([3]);
  const [waitTimeRating, setWaitTimeRating] = useState([3]);
  
  const [reviewText, setReviewText] = useState('');
  const [popiaConsent, setPopiaConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Search professionals
  const handleSearchProfessional = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setProfessionals([]);
      return;
    }

    const res = await fetch(`/api/professionals/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setProfessionals(data);
  };

  // Load institutions when professional is selected
  const handleSelectProfessional = async (prof: Professional) => {
    setSelectedProfessional(prof);
    
    // Fetch institutions where this professional works
    const res = await fetch(`/api/professionals/${prof.id}/institutions`);
    const data = await res.json();
    setInstitutions(data);
    setStep(2);
  };

  // Submit rating
  const handleSubmit = async () => {
    if (!selectedProfessional || !selectedInstitution || !popiaConsent) {
      alert('Please complete all fields and accept the consent form');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/ratings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          professionalId: selectedProfessional.id,
          institutionId: selectedInstitution.id,
          professionalism: professionalismRating[0],
          communication: communicationRating[0],
          waitTime: waitTimeRating[0],
          comment: reviewText,
          popiaConsent,
        }),
      });

      if (response.ok) {
        alert('Thank you for your rating! Your feedback helps improve healthcare quality.');
        // Reset form
        setStep(1);
        setSelectedProfessional(null);
        setSelectedInstitution(null);
        setSearchQuery('');
        setReviewText('');
        setPopiaConsent(false);
        setProfessionalismRating([3]);
        setCommunicationRating([3]);
        setWaitTimeRating([3]);
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to submit rating');
      }
    } catch (error) {
      console.error('Error submitting rating:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Rate Your Healthcare Experience</CardTitle>
        <CardDescription>
          Step {step} of 3: {step === 1 && 'Find Healthcare Professional'}
          {step === 2 && 'Rate Your Experience'}
          {step === 3 && 'Share Your Feedback'}
        </CardDescription>
        
        {/* Progress indicator */}
        <div className="flex gap-2 mt-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full ${s <= step ? 'bg-blue-600' : 'bg-gray-200'}`}
            />
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Step 1: Search Professional */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="professional-search" className="text-lg">
                Healthcare Professional Name & Surname
              </Label>
              <Input
                id="professional-search"
                placeholder="e.g., Dr. Sarah Nkosi"
                value={searchQuery}
                onChange={(e) => handleSearchProfessional(e.target.value)}
                className="mt-2 text-lg"
                autoFocus
              />
            </div>

            {/* Search Results */}
            {professionals.length > 0 && (
              <div className="border rounded-lg divide-y max-h-80 overflow-y-auto">
                {professionals.map((prof) => (
                  <button
                    key={prof.id}
                    onClick={() => handleSelectProfessional(prof)}
                    className="w-full p-4 text-left hover:bg-blue-50 transition-colors"
                  >
                    <div className="font-semibold text-lg">{prof.fullName}</div>
                    {prof.specialization && (
                      <div className="text-sm text-gray-600">{prof.specialization}</div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {searchQuery.length >= 2 && professionals.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No healthcare professionals found. Try a different search.
              </div>
            )}
          </div>
        )}

        {/* Step 2: Select Institution & Rate */}
        {step === 2 && selectedProfessional && (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Rating</div>
              <div className="text-xl font-semibold">{selectedProfessional.fullName}</div>
              {selectedProfessional.specialization && (
                <div className="text-sm text-gray-600">{selectedProfessional.specialization}</div>
              )}
            </div>

            <div>
              <Label htmlFor="institution" className="text-lg">
                Select Hospital/Institution
              </Label>
              <Select
                value={selectedInstitution?.id}
                onValueChange={(value) => {
                  const inst = institutions.find((i) => i.id === value);
                  setSelectedInstitution(inst || null);
                }}
              >
                <SelectTrigger id="institution" className="mt-2">
                  <SelectValue placeholder="Choose where you received care" />
                </SelectTrigger>
                <SelectContent>
                  {institutions.map((inst) => (
                    <SelectItem key={inst.id} value={inst.id}>
                      <div>
                        <div className="font-medium">{inst.name}</div>
                        <div className="text-xs text-gray-500">
                          {inst.city}, {inst.province.replace(/_/g, ' ')}
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedInstitution && (
              <>
                {/* Professionalism Rating */}
                <div className="space-y-3">
                  <Label className="text-lg">Professionalism</Label>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">How professional was the care?</span>
                    {renderStars(professionalismRating[0])}
                  </div>
                  <Slider
                    value={professionalismRating}
                    onValueChange={setProfessionalismRating}
                    min={1}
                    max={5}
                    step={1}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Poor</span>
                    <span>Excellent</span>
                  </div>
                </div>

                {/* Communication Rating */}
                <div className="space-y-3">
                  <Label className="text-lg">Communication</Label>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">How well did they communicate?</span>
                    {renderStars(communicationRating[0])}
                  </div>
                  <Slider
                    value={communicationRating}
                    onValueChange={setCommunicationRating}
                    min={1}
                    max={5}
                    step={1}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Poor</span>
                    <span>Excellent</span>
                  </div>
                </div>

                {/* Wait Time Rating */}
                <div className="space-y-3">
                  <Label className="text-lg">Wait Time</Label>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">How reasonable was the wait time?</span>
                    {renderStars(waitTimeRating[0])}
                  </div>
                  <Slider
                    value={waitTimeRating}
                    onValueChange={setWaitTimeRating}
                    min={1}
                    max={5}
                    step={1}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Very Long</span>
                    <span>Very Short</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                    Back
                  </Button>
                  <Button onClick={() => setStep(3)} className="flex-1">
                    Next: Add Review
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Step 3: Review & Consent */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg space-y-2">
              <div className="text-sm text-gray-600">Your Rating Summary</div>
              <div className="text-xl font-semibold">{selectedProfessional?.fullName}</div>
              <div className="text-sm">{selectedInstitution?.name}</div>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div>
                  <div className="text-xs text-gray-600">Professionalism</div>
                  {renderStars(professionalismRating[0])}
                </div>
                <div>
                  <div className="text-xs text-gray-600">Communication</div>
                  {renderStars(communicationRating[0])}
                </div>
                <div>
                  <div className="text-xs text-gray-600">Wait Time</div>
                  {renderStars(waitTimeRating[0])}
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="review" className="text-lg">
                Share Your Experience (Optional)
              </Label>
              <Textarea
                id="review"
                placeholder="Tell us about your visit. What went well? What could be improved?"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="mt-2 min-h-[150px]"
                rows={6}
              />
            </div>

            {/* POPIA Consent */}
            <div className="border-2 border-blue-200 rounded-lg p-6 bg-blue-50 space-y-4">
              <h3 className="font-semibold text-lg">Privacy & Consent (POPIA Compliance)</h3>
              
              <div className="text-sm space-y-2 text-gray-700">
                <p>
                  We are committed to protecting your privacy in accordance with the Protection of Personal 
                  Information Act (POPIA). Your personal information will be used solely for improving 
                  healthcare quality in South Africa.
                </p>
                <p className="font-medium">We collect:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Your rating and review of healthcare services</li>
                  <li>Visit information (healthcare professional and institution)</li>
                  <li>Your email address for verification purposes</li>
                </ul>
                <p className="font-medium mt-3">Your rights:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>You may request access to or deletion of your data</li>
                  <li>Your data will not be shared with third parties without consent</li>
                  <li>You can contact us at privacy@healthcareratings.co.za</li>
                </ul>
              </div>

              <div className="flex items-start space-x-3 pt-2">
                <Checkbox
                  id="popia-consent"
                  checked={popiaConsent}
                  onCheckedChange={(checked) => setPopiaConsent(checked as boolean)}
                  className="mt-1"
                />
                <Label htmlFor="popia-consent" className="text-sm leading-relaxed cursor-pointer">
                  I consent to the collection and processing of my personal information as described above, 
                  in accordance with POPIA. I understand my rights and how my data will be used.
                </Label>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!popiaConsent || isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Rating'}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
