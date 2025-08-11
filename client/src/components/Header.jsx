import { useState, useEffect } from 'react'
import { FiSearch, FiBell, FiSettings, FiSun, FiMoon, FiChevronDown, FiUser, FiLogOut } from 'react-icons/fi'
import { RiShieldUserLine, RiDashboardLine } from 'react-icons/ri'
import { IoSchoolOutline } from 'react-icons/io5'

const Header = ({ sidebarOpen, setSidebarOpen, darkMode, setDarkMode }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  
  // Mock auto-save functionality
  useEffect(() => {
    if (searchQuery) {
      setIsSaving(true)
      const timer = setTimeout(() => setIsSaving(false), 1500)
      return () => clearTimeout(timer)
    }
  }, [searchQuery])

  const user = {
    name: 'John Doe',
    role: 'Admin',
    email: 'john.doe@educore.edu',
    avatar: '/avatar.png'
  }

  const closeAllDropdowns = () => {
    setNotificationsOpen(false)
    setProfileOpen(false)
    setSettingsOpen(false)
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => closeAllDropdowns()
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-20">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side - Mobile menu and search */}
        <div className="flex items-center flex-1">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 mr-2"
            onClick={(e) => {
              e.stopPropagation()
              setSidebarOpen(!sidebarOpen)
            }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Search */}
          <div className="relative max-w-md w-full ml-13">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search students, exams, invoices..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg leading-5 bg-white dark:bg-gray-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-3 ml-4">
          {/* Auto-save indicator */}
          <div className={`flex items-center text-sm px-2 py-1 rounded-md transition-all duration-300 ${isSaving ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300' : 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-300'}`}>
            <span className={`h-2 w-2 rounded-full mr-2 ${isSaving ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`}></span>
            {isSaving ? 'Saving...' : 'All saved'}
          </div>

          {/* Academic year switcher */}
          <div className="hidden md:block relative">
            <button 
              className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1 text-sm transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                // Add year switcher dropdown here if needed
              }}
            >
              <IoSchoolOutline className="text-gray-600 dark:text-gray-300" />
              <span>2023-2024</span>
              <FiChevronDown className="text-gray-500 text-xs" />
            </button>
          </div>

          {/* Theme toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setDarkMode(!darkMode)
            }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <FiSun className="text-yellow-400 w-5 h-5" />
            ) : (
              <FiMoon className="text-gray-600 dark:text-gray-300 w-5 h-5" />
            )}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setNotificationsOpen(!notificationsOpen)
                setProfileOpen(false)
                setSettingsOpen(false)
              }}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 relative transition-colors"
              aria-label="Notifications"
            >
              <FiBell className="text-gray-600 dark:text-gray-300 w-5 h-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 border border-white dark:border-gray-900"></span>
            </button>
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden z-50 border border-gray-200 dark:border-gray-700 transform origin-top-right transition-all duration-200">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <h3 className="font-medium text-gray-800 dark:text-white">Notifications</h3>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">3 new</span>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-96 overflow-y-auto">
                  <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                    <div className="flex items-start">
                      <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg mr-3">
                        <FiFileText className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">New fee payment received</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">From Student #1234 ($250.00)</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">10 mins ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                    <div className="flex items-start">
                      <div className="bg-green-100 dark:bg-green-900/50 p-2 rounded-lg mr-3">
                        <FiUsers className="text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Attendance marked</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">For Class 10A (32/35 present)</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                    <div className="flex items-start">
                      <div className="bg-purple-100 dark:bg-purple-900/50 p-2 rounded-lg mr-3">
                        <FiBook className="text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">New exam scheduled</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Mathematics - March 15th</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">2 days ago</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-3 text-center text-sm bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700">
                  <button className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick settings */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSettingsOpen(!settingsOpen)
                setProfileOpen(false)
                setNotificationsOpen(false)
              }}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Settings"
            >
              <FiSettings className="text-gray-600 dark:text-gray-300 w-5 h-5" />
            </button>
            {settingsOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden z-50 border border-gray-200 dark:border-gray-700 transform origin-top-right transition-all duration-200">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="font-medium text-gray-800 dark:text-white">Quick Settings</h3>
                </div>
                <div className="p-4 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">Language</label>
                    <select className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">Timezone</label>
                    <select className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                      <option>UTC+05:30 (IST)</option>
                      <option>UTC+00:00 (GMT)</option>
                      <option>UTC-05:00 (EST)</option>
                    </select>
                  </div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700 text-center">
                  <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium">
                    Advanced Settings
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setProfileOpen(!profileOpen)
                setNotificationsOpen(false)
                setSettingsOpen(false)
              }}
              className="flex items-center space-x-2 focus:outline-none group"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-medium shadow-sm">
                {user.name.charAt(0)}
              </div>
              <div className="hidden md:flex items-center">
                <span className="font-medium text-gray-700 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {user.name}
                </span>
                <FiChevronDown className={`ml-1 text-gray-500 transition-transform ${profileOpen ? 'transform rotate-180' : ''}`} />
              </div>
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden z-50 border border-gray-200 dark:border-gray-700 transform origin-top-right transition-all duration-200">
                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                  <div className="mt-1">
                    <RoleBadge role={user.role} />
                  </div>
                </div>
                <div className="py-1">
                  <a
                    href="#"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <FiUser className="mr-2" /> Profile
                  </a>
                  <a
                    href="#"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <RiDashboardLine className="mr-2" /> Dashboard
                  </a>
                  <a
                    href="#"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <RiShieldUserLine className="mr-2" /> Admin Panel
                  </a>
                </div>
                <div className="py-1 border-t border-gray-200 dark:border-gray-700">
                  <a
                    href="#"
                    className="flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <FiLogOut className="mr-2" /> Sign out
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

const RoleBadge = ({ role }) => {
  const roleColors = {
    Admin: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    Teacher: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Accountant: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Student: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
        roleColors[role] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
      }`}
    >
      {role}
    </span>
  )
}

export default Header