import { FiUsers, FiBook, FiDollarSign, FiCalendar, FiArrowUpRight, FiClock, FiSearch } from 'react-icons/fi'
import { motion } from 'framer-motion'

const Dashboard = () => {
  const stats = [
    { 
      title: 'Total Students', 
      value: '1,245', 
      icon: <FiUsers className="text-blue-500" size={20} />, 
      change: '+12% from last term', 
      trend: 'up',
      color: 'bg-blue-100 dark:bg-blue-900/30',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    { 
      title: 'Total Classes', 
      value: '32', 
      icon: <FiBook className="text-green-500" size={20} />, 
      change: '+2 new classes', 
      trend: 'up',
      color: 'bg-green-100 dark:bg-green-900/30',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    { 
      title: 'Fees Collected', 
      value: 'रु48,250', 
      icon: <FiDollarSign className="text-purple-500" size={20} />, 
      change: '85% of target', 
      trend: 'up',
      color: 'bg-purple-100 dark:bg-purple-900/30',
      borderColor: 'border-purple-200 dark:border-purple-800'
    },
    { 
      title: 'Upcoming Exams', 
      value: '3', 
      icon: <FiCalendar className="text-amber-500" size={20} />, 
      change: 'Next: Math Final', 
      trend: 'up',
      color: 'bg-amber-100 dark:bg-amber-900/30',
      borderColor: 'border-amber-200 dark:border-amber-800'
    }
  ]

  const recentActivity = [
    { id: 1, user: 'Sarah Johnson', action: 'marked attendance for Class 10A', time: '10 mins ago', avatar: 'SJ', accent: 'bg-blue-500' },
    { id: 2, user: 'Robert Chen', action: 'submitted marks for Physics Midterm', time: '25 mins ago', avatar: 'RC', accent: 'bg-green-500' },
    { id: 3, user: 'Admin', action: 'created new fee structure for Term 2', time: '1 hour ago', avatar: 'AD', accent: 'bg-purple-500' },
    { id: 4, user: 'Lisa Wong', action: 'paid invoice #INV-2023-1245', time: '2 hours ago', avatar: 'LW', accent: 'bg-amber-500' },
    { id: 5, user: 'System', action: 'automated backup completed', time: 'Yesterday', avatar: 'SY', accent: 'bg-gray-500' }
  ]

  return (
    <div className="space-y-6 p-4 ml-13">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard Overview</h1>
        <div className="relative w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400 dark:text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search students, exams, invoices..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-gray-800 dark:text-white transition-all duration-200"
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            className={`p-5 rounded-xl shadow-sm border ${stat.borderColor} ${stat.color} transition-all duration-200 hover:shadow-md`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold dark:text-white mb-2">{stat.value}</p>
                <div className="flex items-center">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    stat.trend === 'up' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200'
                  }`}>
                    {stat.trend === 'up' ? (
                      <FiArrowUpRight className="mr-1" size={12} />
                    ) : (
                      <FiArrowUpRight className="mr-1 transform rotate-180" size={12} />
                    )}
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 shadow-sm border border-white/20 dark:border-gray-700">
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h2 className="font-semibold text-gray-800 dark:text-white">Recent Activity</h2>
            <motion.button 
              whileHover={{ x: 2 }}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center"
            >
              View All
              <FiArrowUpRight className="ml-1" size={14} />
            </motion.button>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {recentActivity.map((activity, index) => (
              <motion.div 
                key={activity.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
              >
                <div className="flex items-start">
                  <div className={`h-10 w-10 rounded-full ${activity.accent} flex items-center justify-center text-white font-medium flex-shrink-0`}>
                    {activity.avatar}
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm text-gray-800 dark:text-gray-200">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <div className="flex items-center mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <FiClock className="mr-1" size={12} />
                      {activity.time}
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-full hover:bg-gray-200/50 dark:hover:bg-gray-700/50">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="font-semibold text-gray-800 dark:text-white mb-4">Quick Stats</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Classes</p>
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold dark:text-white">32 Classes</p>
                <motion.span 
                  whileHover={{ scale: 1.05 }}
                  className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200 px-2 py-1 rounded"
                >
                  +2 this term
                </motion.span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Fees Collection Rate</p>
              <div className="flex items-center justify-between">
                <p className="text-lg font-semibold dark:text-white">85%</p>
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 0.8 }}
                    className="bg-green-500 h-2 rounded-full" 
                  />
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Next Exam</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold dark:text-white">Math Final</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">July 30, 2023</p>
                </div>
                <motion.span 
                  whileHover={{ scale: 1.05 }}
                  className="text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200 px-2 py-1 rounded"
                >
                  4 days left
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard