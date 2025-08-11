// import { useState } from 'react'
// import { Outlet } from 'react-router-dom'
// import Sidebar from './components/Sidebar'
// import Header from './components/Header'
// import { Toaster } from 'react-hot-toast'

// function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false)
//   const [darkMode, setDarkMode] = useState(false)

//   return (
//     <div className={`flex h-screen ${darkMode ? 'dark' : ''}`}>
//       <div className="flex flex-1 flex-col overflow-hidden">
//         <Header 
//           sidebarOpen={sidebarOpen}
//           setSidebarOpen={setSidebarOpen}
//           darkMode={darkMode}
//           setDarkMode={setDarkMode}
//         />
//         <div className="flex flex-1 overflow-hidden">
//           <Sidebar 
//             sidebarOpen={sidebarOpen}
//             setSidebarOpen={setSidebarOpen}
//           />
//           <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
//             <Outlet />
//           </main>
//         </div>
//       </div>
//       <Toaster position="top-right" />
//     </div>
//   )
// }

// export default App

// import { useState } from 'react'
// import { Outlet, Routes, Route, Navigate } from 'react-router-dom'
// import Sidebar from './components/Sidebar'
// import Header from './components/Header'
// import { Toaster } from 'react-hot-toast'
// import Dashboard from './pages/Dashboard' 

// function App() {
//   const [sidebarOpen, setSidebarOpen] = useState(false)
//   const [darkMode, setDarkMode] = useState(false)

//   return (
//     <div className={`flex h-screen ${darkMode ? 'dark' : ''}`}>
//       <div className="flex flex-1 flex-col overflow-hidden">
//         <Header 
//           sidebarOpen={sidebarOpen}
//           setSidebarOpen={setSidebarOpen}
//           darkMode={darkMode}
//           setDarkMode={setDarkMode}
//         />
//         <div className="flex flex-1 overflow-hidden">
//           <Sidebar 
//             sidebarOpen={sidebarOpen}
//             setSidebarOpen={setSidebarOpen}
//           />
//           <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
//             <Routes>
//               <Route path="/" element={<Navigate to="/dashboard" replace />} />
//               <Route path="/dashboard" element={<Dashboard />} />
//               {/* Other routes will go here */}
//               <Route path="*" element={<Outlet />} />
//             </Routes>
//           </main>
//         </div>
//       </div>
//       <Toaster position="top-right" />
//     </div>
//   )
// }

// export default App



import { useState } from 'react';
import { Outlet, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleLogout = () => {
    console.log('Logging out...');
    // Add your logout logic here
  };

  return (
    <div className={`flex h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header 
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar 
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            onLogout={handleLogout}
          />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-white dark:bg-gray-900 transition-colors duration-300 text-gray-900 dark:text-gray-100">

            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              {/* Add other routes here */}
              <Route path="*" element={<Outlet />} />
            </Routes>
             <footer className="py-4 px-6 text-center text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} Reserved by WakeUpIT
            </footer>
          </main>
          
        </div>
        
      </div>
      
      <Toaster position="top-right" />
      
    </div>
    
  );
}

export default App;