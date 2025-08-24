import { Brain, Play, Target, TrendingUp, Users, Clock, Award, Zap } from 'lucide-react'

export default function HowItWorksPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">How AI Interview Pro Works</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover how our AI-powered platform transforms your interview preparation experience
        </p>
      </div>

      {/* Step-by-Step Process */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Your Journey to Interview Success</h2>
        
        <div className="space-y-12">
          {/* Step 1 */}
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center text-white text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Choose Your Interview Type</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Select from behavioral, technical, case study, or industry-specific interviews. 
                Our platform adapts to your career goals and target positions.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Behavioral interviews for soft skills</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Technical questions for technical roles</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Case studies for consulting roles</span>
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="text-center">
                  <div className="p-4 bg-blue-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <Play className="w-10 h-10 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Start Your Practice</h4>
                  <p className="text-gray-600">Begin with a mock interview session tailored to your needs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8">
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-full w-16 h-16 flex items-center justify-center text-white text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">AI-Powered Mock Interview</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Experience realistic interview scenarios with our advanced AI interviewer. 
                Get asked relevant questions based on your chosen path and experience level.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Real-time question generation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-pink-600" />
                  <span className="text-gray-700">Timed responses for pressure simulation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <span className="text-gray-700">Adaptive difficulty based on performance</span>
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="text-center">
                  <div className="p-4 bg-purple-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <Brain className="w-10 h-10 text-purple-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">AI Interviewer</h4>
                  <p className="text-gray-600">Advanced AI that adapts to your responses and skill level</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-full w-16 h-16 flex items-center justify-center text-white text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Get Detailed Feedback</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Receive comprehensive analysis of your performance, including communication skills, 
                answer quality, and areas for improvement. Our AI provides actionable insights.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Performance scoring and metrics</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-teal-600" />
                  <span className="text-gray-700">Specific improvement recommendations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Communication style analysis</span>
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="text-center">
                  <div className="p-4 bg-green-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <TrendingUp className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Performance Analytics</h4>
                  <p className="text-gray-600">Track your progress and see measurable improvements over time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Benefits */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Why Choose AI Interview Pro?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="p-4 bg-blue-100 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Instant Feedback</h3>
            <p className="text-gray-600 text-sm">Get immediate AI-powered analysis after each practice session</p>
          </div>
          
          <div className="text-center">
            <div className="p-4 bg-purple-100 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Target className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Personalized Learning</h3>
            <p className="text-gray-600 text-sm">AI adapts to your skill level and learning pace</p>
          </div>
          
          <div className="text-center">
            <div className="p-4 bg-green-100 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Clock className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Practice Anytime</h3>
            <p className="text-gray-600 text-sm">24/7 access to practice sessions and resources</p>
          </div>
          
          <div className="text-center">
            <div className="p-4 bg-yellow-100 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Award className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Proven Results</h3>
            <p className="text-gray-600 text-sm">Thousands of users have improved their interview skills</p>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200/50 mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Success Stories</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold">
                95%
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-center mb-2">Success Rate</h3>
            <p className="text-gray-600 text-center text-sm">Users who improved their interview performance</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold">
                2.5x
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-center mb-2">Confidence Boost</h3>
            <p className="text-gray-600 text-center text-sm">Average increase in interview confidence</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold">
                3.2x
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-center mb-2">Job Offers</h3>
            <p className="text-gray-600 text-center text-sm">More job offers after using our platform</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Transform Your Interview Skills?</h2>
        <p className="text-xl text-gray-600 mb-8">Start practicing with AI Interview Pro today</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 text-lg font-semibold shadow-lg hover:shadow-xl">
            Start Free Practice
          </button>
          <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition-all duration-200 text-lg font-semibold">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}
