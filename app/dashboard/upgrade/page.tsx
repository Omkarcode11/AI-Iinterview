import { Brain, CheckCircle, Star, Zap, Users, Target, TrendingUp } from 'lucide-react'

export default function UpgradePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Upgrade to AI Interview Pro</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Unlock premium features and take your interview preparation to the next level
        </p>
      </div>

      {/* Feature Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Free Plan */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Free Plan</h3>
            <p className="text-gray-600">Perfect for getting started</p>
          </div>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700">5 practice interviews per month</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700">Basic AI feedback</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700">Standard question bank</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700">Progress tracking</span>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-800 mb-2">$0</div>
            <p className="text-gray-600 mb-4">Forever free</p>
            <button className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 transition-colors duration-200">
              Current Plan
            </button>
          </div>
        </div>

        {/* Pro Plan */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 shadow-2xl text-white relative overflow-hidden">
          {/* Popular Badge */}
          <div className="absolute -top-4 right-8 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
            <Star className="w-4 h-4" />
            <span>MOST POPULAR</span>
          </div>
          
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Pro Plan</h3>
            <p className="text-blue-100">Everything you need to succeed</p>
          </div>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Unlimited practice interviews</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Advanced AI feedback & analysis</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Premium question bank (1000+ questions)</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Detailed performance analytics</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Custom interview scenarios</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Priority support</span>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">$19</div>
            <p className="text-blue-100 mb-4">per month</p>
            <button className="w-full px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-gray-100 transition-colors duration-200 font-semibold shadow-lg">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>

      {/* Premium Features */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Premium Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Advanced AI Analysis</h3>
            <p className="text-gray-600">Get detailed insights into your communication style, body language, and response quality</p>
          </div>
          
          <div className="text-center">
            <div className="p-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Personalized Coaching</h3>
            <p className="text-gray-600">AI-powered recommendations tailored to your specific weaknesses and goals</p>
          </div>
          
          <div className="text-center">
            <div className="p-4 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Progress Analytics</h3>
            <p className="text-gray-600">Track your improvement over time with detailed metrics and performance insights</p>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200/50">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">What Our Pro Users Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Sarah Chen</h4>
                <p className="text-sm text-gray-600">Software Engineer at Google</p>
              </div>
            </div>
            <p className="text-gray-700">"The Pro plan's advanced AI feedback helped me identify areas I never knew I needed to improve. I landed my dream job within 2 months!"</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Michael Rodriguez</h4>
                <p className="text-sm text-gray-600">Product Manager at Amazon</p>
              </div>
            </div>
            <p className="text-gray-700">"The custom interview scenarios and unlimited practice sessions gave me the confidence I needed. Worth every penny!"</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Ace Your Next Interview?</h2>
        <p className="text-xl text-gray-600 mb-8">Join thousands of professionals who have upgraded to Pro</p>
        <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 text-lg font-semibold shadow-lg hover:shadow-xl">
          Start Your Free Trial
        </button>
        <p className="text-sm text-gray-500 mt-4">7-day free trial • Cancel anytime • No commitment</p>
      </div>
    </div>
  )
}
