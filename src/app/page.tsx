import { Heart, Star, Shield, TrendingUp } from 'lucide-react';
import { RatingWizard } from '@/components/RatingWizard';
import { InstitutionsDashboard } from '@/components/InstitutionsDashboard';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header/Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="flex justify-center mb-4">
              <Heart className="h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              South African Healthcare Ratings
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Rate healthcare professionals and institutions to help improve quality of care across South Africa
            </p>
          </div>
        </div>
      </header>

      {/* Features Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-none shadow-none">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Star className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Comprehensive Ratings</h3>
                  <p className="text-sm text-gray-600">
                    Rate professionalism, communication, and wait times
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-none">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">POPIA Compliant</h3>
                  <p className="text-sm text-gray-600">
                    Your privacy is protected according to South African law
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-none">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Data-Driven Insights</h3>
                  <p className="text-sm text-gray-600">
                    See top-rated institutions by province and category
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 space-y-16">
        {/* Rating Section */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Rate Your Healthcare Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Share your experience to help others make informed decisions about their healthcare
            </p>
          </div>
          <RatingWizard />
        </section>

        {/* Dashboard Section */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Top-Rated Healthcare Institutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover the highest-rated hospitals and clinics in your province
            </p>
          </div>
          <InstitutionsDashboard />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div>
              <h3 className="font-semibold text-lg mb-4">About</h3>
              <p className="text-gray-400 text-sm">
                South African Healthcare Ratings is a platform dedicated to improving healthcare 
                quality through transparent patient feedback and ratings.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Privacy</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>POPIA Compliant</li>
                <li>Secure Data Handling</li>
                <li>Verified Patient System</li>
                <li>privacy@healthcareratings.co.za</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Provinces Covered</h3>
              <ul className="grid grid-cols-2 gap-1 text-xs text-gray-400">
                <li>Gauteng</li>
                <li>Western Cape</li>
                <li>KwaZulu-Natal</li>
                <li>Eastern Cape</li>
                <li>Free State</li>
                <li>Limpopo</li>
                <li>Mpumalanga</li>
                <li>Northern Cape</li>
                <li>North West</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} South African Healthcare Ratings. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
