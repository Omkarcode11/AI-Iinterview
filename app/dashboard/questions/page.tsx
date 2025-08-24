import { Brain, FileText, Search, Filter, Plus } from 'lucide-react'

export default function QuestionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Interview Questions</h1>
        <p className="text-gray-600">Practice with industry-specific questions and improve your skills</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search questions by topic, industry, or difficulty..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
            />
          </div>
          <div className="flex gap-3">
            <button className="flex items-center space-x-2 px-4 py-3 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors duration-200">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl">
              <Plus className="w-5 h-5" />
              <span className="font-medium">New Question</span>
            </button>
          </div>
        </div>
      </div>

      {/* Question Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Behavioral</h3>
              <p className="text-gray-600 text-sm">50 questions</p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">Practice common behavioral interview questions and learn how to structure your responses using the STAR method.</p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Last updated: 2 days ago</span>
            <button className="text-blue-600 hover:text-blue-700 font-medium">Start Practice →</button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Technical</h3>
              <p className="text-gray-600 text-sm">75 questions</p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">Master technical interview questions with detailed explanations and step-by-step solutions.</p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Last updated: 1 day ago</span>
            <button className="text-blue-600 hover:text-blue-700 font-medium">Start Practice →</button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl">
              <Search className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Case Studies</h3>
              <p className="text-gray-600 text-sm">30 questions</p>
            </div>
          </div>
          <p className="text-gray-600 mb-4">Work through real-world case studies and develop your problem-solving and analytical skills.</p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Last updated: 3 days ago</span>
            <button className="text-blue-600 hover:text-blue-700 font-medium">Start Practice →</button>
          </div>
        </div>
      </div>

      {/* Recent Questions */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Questions</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors duration-200">
            <div>
              <h3 className="font-semibold text-gray-800">Tell me about a time you faced a difficult challenge at work</h3>
              <p className="text-sm text-gray-600">Behavioral • Difficulty: Medium</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Practice
            </button>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors duration-200">
            <div>
              <h3 className="font-semibold text-gray-800">How would you optimize a slow-performing database query?</h3>
              <p className="text-sm text-gray-600">Technical • Difficulty: Hard</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Practice
            </button>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors duration-200">
            <div>
              <h3 className="font-semibold text-gray-800">Design a ride-sharing app for a new market</h3>
              <p className="text-sm text-gray-600">Case Study • Difficulty: Medium</p>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Practice
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
