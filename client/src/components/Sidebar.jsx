// import { useState } from 'react'
// import { NavLink } from 'react-router-dom'
// import { FiChevronDown, FiChevronRight } from 'react-icons/fi'
// import { 
//   FiHome, 
//   FiBook, 
//   FiUsers, 
//   FiFileText, 
//   FiDollarSign, 
//   FiSettings,
//   FiTool,
//   FiDatabase,
//   FiHelpCircle,
//   FiLogOut,
//   FiAward,
//   FiUserPlus,
//   FiClipboard,
//   FiBarChart2,
//   FiLayers,
//   FiBell,
//   FiShield,
//   FiActivity
// } from 'react-icons/fi'

// const Sidebar = ({ sidebarOpen }) => {
//   const [openSections, setOpenSections] = useState({
//     classes: true,
//     exams: false,
//     fees: false,
//     staff: false,
//     settings: false,
//     advanced: false
//   })

//   const toggleSection = (section) => {
//     setOpenSections(prev => ({
//       ...prev,
//       [section]: !prev[section]
//     }))
//   }

//   return (
//     <aside 
//       className={`w-64 bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 border-r border-gray-200 dark:border-gray-700 flex-shrink-0 transition-all duration-300 fixed md:relative h-full z-30 ${
//         sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20'
//       }`}
//     >
//       <div className="h-full overflow-y-auto flex flex-col">
//         <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-center md:justify-start">
//           <div className={`bg-blue-600 text-white p-2 rounded-lg ${sidebarOpen ? 'mr-3' : 'mx-auto'}`}>
//             <FiBook className="text-xl" />
//           </div>
//           {sidebarOpen && (
//             <h1 className="text-xl font-bold text-gray-800 dark:text-white whitespace-nowrap">
//               EduCore
//             </h1>
//           )}
//         </div>
        
//         <nav className="p-2 flex-1 flex flex-col">
//           <div className="flex-1">
//             {/* Dashboard */}
//             <NavItem 
//               to="/dashboard" 
//               icon={<FiHome className="text-lg" />}
//               label="Dashboard" 
//               sidebarOpen={sidebarOpen}
//             />
            
//             {/* Classes & Students */}
//             <SidebarSection 
//               icon={<FiBook className="text-lg" />}
//               label="Classes & Students"
//               open={openSections.classes}
//               toggle={() => toggleSection('classes')}
//               sidebarOpen={sidebarOpen}
//             >
//               <NavItem to="/classes" label="All Classes" sidebarOpen={sidebarOpen} />
//               <NavItem to="/students" label="Student List" sidebarOpen={sidebarOpen} />
//               <NavItem to="/attendance" label="Attendance" sidebarOpen={sidebarOpen} />
//             </SidebarSection>
            
//             {/* Exams & Marks */}
//             <SidebarSection 
//               icon={<FiFileText className="text-lg" />}
//               label="Exams & Marks"
//               open={openSections.exams}
//               toggle={() => toggleSection('exams')}
//               sidebarOpen={sidebarOpen}
//             >
//               <NavItem to="/exams" label="Exams & Terms" sidebarOpen={sidebarOpen} />
//               <NavItem to="/marks-entry" label="Marks Entry" sidebarOpen={sidebarOpen} />
//               <NavItem to="/marksheets" label="Marksheets" sidebarOpen={sidebarOpen} />
//               <NavItem to="/certificates" label="Certificates" sidebarOpen={sidebarOpen} />
//             </SidebarSection>
            
//             {/* Fees & Finance */}
//             <SidebarSection 
//               icon={<FiDollarSign className="text-lg" />}
//               label="Fees & Finance"
//               open={openSections.fees}
//               toggle={() => toggleSection('fees')}
//               sidebarOpen={sidebarOpen}
//             >
//               <NavItem to="/fee-structure" label="Fee Structures" sidebarOpen={sidebarOpen} />
//               <NavItem to="/invoices" label="Invoices" sidebarOpen={sidebarOpen} />
//               <NavItem to="/payment-status" label="Payment Status" sidebarOpen={sidebarOpen} />
//               <NavItem to="/ledgers" label="Ledgers" sidebarOpen={sidebarOpen} />
//             </SidebarSection>
            
//             {/* Staff Management */}
//             <SidebarSection 
//               icon={<FiUsers className="text-lg" />}
//               label="Staff Management"
//               open={openSections.staff}
//               toggle={() => toggleSection('staff')}
//               sidebarOpen={sidebarOpen}
//             >
//               <NavItem to="/staff" label="Staff List" sidebarOpen={sidebarOpen} />
//               <NavItem to="/assign-classes" label="Assign Classes" sidebarOpen={sidebarOpen} />
//             </SidebarSection>
            
//             {/* Settings */}
//             <SidebarSection 
//               icon={<FiSettings className="text-lg" />}
//               label="Settings"
//               open={openSections.settings}
//               toggle={() => toggleSection('settings')}
//               sidebarOpen={sidebarOpen}
//             >
//               <NavItem to="/school-info" label="School Info" sidebarOpen={sidebarOpen} />
//               <NavItem to="/grading" label="Grading Schemes" sidebarOpen={sidebarOpen} />
//               <NavItem to="/templates" label="Templates" sidebarOpen={sidebarOpen} />
//               <NavItem to="/attendance-rules" label="Attendance Rules" sidebarOpen={sidebarOpen} />
//               <NavItem to="/notifications" label="Notifications" sidebarOpen={sidebarOpen} />
//               <NavItem to="/backup" label="Backup" sidebarOpen={sidebarOpen} />
//             </SidebarSection>
            
//             {/* Advanced */}
//             <SidebarSection 
//               icon={<FiTool className="text-lg" />}
//               label="Advanced"
//               open={openSections.advanced}
//               toggle={() => toggleSection('advanced')}
//               sidebarOpen={sidebarOpen}
//             >
//               <NavItem to="/users" label="User Management" sidebarOpen={sidebarOpen} />
//               <NavItem to="/password-policy" label="Password Policy" sidebarOpen={sidebarOpen} />
//               <NavItem to="/audit-logs" label="Audit Logs" sidebarOpen={sidebarOpen} />
//             </SidebarSection>
//           </div>
          
//           {/* Bottom Items */}
//           <div className="mt-auto border-t border-gray-200 dark:border-gray-700 pt-2">
//             <NavItem 
//               to="/import-export" 
//               icon={<FiDatabase className="text-lg" />}
//               label="Import/Export" 
//               sidebarOpen={sidebarOpen}
//             />
//             <NavItem 
//               to="/help" 
//               icon={<FiHelpCircle className="text-lg" />}
//               label="Help/Docs" 
//               sidebarOpen={sidebarOpen}
//             />
//             <NavItem 
//               to="/logout" 
//               icon={<FiLogOut className="text-lg" />}
//               label="Logout" 
//               sidebarOpen={sidebarOpen}
//               className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
//             />
//           </div>
//         </nav>
//       </div>
//     </aside>
//   )
// }

// const SidebarSection = ({ icon, label, open, toggle, children, sidebarOpen }) => {
//   return (
//     <div className="mb-1">
//       <button
//         onClick={toggle}
//         className={`flex items-center w-full p-2 text-left rounded-md hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors ${
//           sidebarOpen ? 'justify-between' : 'justify-center'
//         }`}
//       >
//         <div className="flex items-center">
//           <span className={`text-blue-600 dark:text-blue-400 ${sidebarOpen ? 'mr-3' : ''}`}>
//             {icon}
//           </span>
//           {sidebarOpen && <span className="text-gray-700 dark:text-gray-300">{label}</span>}
//         </div>
//         {sidebarOpen && (
//           open ? <FiChevronDown className="text-gray-500" /> : <FiChevronRight className="text-gray-500" />
//         )}
//       </button>
//       {open && sidebarOpen && (
//         <div className="ml-8 pl-3 border-l-2 border-blue-200 dark:border-blue-800/50">
//           {children}
//         </div>
//       )}
//     </div>
//   )
// }

// const NavItem = ({ to, icon, label, sidebarOpen, className = '' }) => {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }) => 
//         `flex items-center p-2 rounded-md mb-1 transition-colors ${
//           isActive 
//             ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200 font-medium' 
//             : `hover:bg-blue-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 ${className}`
//         } ${sidebarOpen ? '' : 'justify-center'}`
//       }
//     >
//       <span className={`text-blue-600 dark:text-blue-400 ${sidebarOpen ? 'mr-3' : ''}`}>
//         {icon}
//       </span>
//       {sidebarOpen && <span>{label}</span>}
//     </NavLink>
//   )
// }

// export default Sidebar





// import { useState, useEffect } from 'react';
// import { NavLink } from 'react-router-dom';
// import { 
//   FiHome, FiBook, FiUsers, FiFileText, FiDollarSign, 
//   FiSettings, FiTool, FiDatabase, FiHelpCircle, FiLogOut,
//   FiChevronDown, FiChevronRight 
// } from 'react-icons/fi';

// const Sidebar = ({ sidebarOpen, onLogout }) => {
//   const [isDesktop, setIsDesktop] = useState(false);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsDesktop(window.innerWidth >= 768);
//     };
    
//     handleResize();
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   // On desktop, always show expanded (names + dropdowns)
//   const showFullNavigation = isDesktop || sidebarOpen;

//   return (
//     <aside 
//       className={`w-64 bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 border-r border-gray-200 dark:border-gray-700 flex-shrink-0 transition-all duration-300 fixed h-full z-30 ${
//         sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-64'
//       }`}
//     >
//       <div className="h-full overflow-y-auto flex flex-col">
//         {/* Logo/Brand */}
//         <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center">
//           <div className="bg-blue-600 text-white p-2 rounded-lg mr-3">
//             <FiBook className="text-xl" />
//           </div>
//           <h1 className="text-xl font-bold text-gray-800 dark:text-white whitespace-nowrap">
//             EduCore
//           </h1>
//         </div>
        
//         {/* Navigation */}
//         <nav className="p-2 flex-1 flex flex-col">
//           <div className="flex-1">
//             <NavItem 
//               to="/dashboard" 
//               icon={<FiHome />}
//               label="Dashboard" 
//               showLabel={showFullNavigation}
//             />
            
//             <NavSection 
//               icon={<FiBook />}
//               label="Classes & Students"
//               showLabel={showFullNavigation}
//             >
//               <NavItem to="/classes" label="All Classes" showLabel={showFullNavigation} />
//               <NavItem to="/students" label="Student List" showLabel={showFullNavigation} />
//               <NavItem to="/attendance" label="Attendance" showLabel={showFullNavigation} />
//             </NavSection>
            
//             <NavSection 
//               icon={<FiFileText />}
//               label="Exams & Marks"
//               showLabel={showFullNavigation}
//             >
//               <NavItem to="/exams" label="Exams & Terms" showLabel={showFullNavigation} />
//               <NavItem to="/marks-entry" label="Marks Entry" showLabel={showFullNavigation} />
//               <NavItem to="/marksheets" label="Marksheets" showLabel={showFullNavigation} />
//               <NavItem to="/certificates" label="Certificates" showLabel={showFullNavigation} />
//             </NavSection>
            
//             <NavSection 
//               icon={<FiDollarSign />}
//               label="Fees & Finance"
//               showLabel={showFullNavigation}
//             >
//               <NavItem to="/fee-structure" label="Fee Structures" showLabel={showFullNavigation} />
//               <NavItem to="/invoices" label="Invoices" showLabel={showFullNavigation} />
//               <NavItem to="/payment-status" label="Payment Status" showLabel={showFullNavigation} />
//               <NavItem to="/ledgers" label="Ledgers" showLabel={showFullNavigation} />
//             </NavSection>
            
//             <NavSection 
//               icon={<FiUsers />}
//               label="Staff Management"
//               showLabel={showFullNavigation}
//             >
//               <NavItem to="/staff" label="Staff List" showLabel={showFullNavigation} />
//               <NavItem to="/assign-classes" label="Assign Classes" showLabel={showFullNavigation} />
//             </NavSection>
            
//             <NavSection 
//               icon={<FiSettings />}
//               label="Settings"
//               showLabel={showFullNavigation}
//             >
//               <NavItem to="/school-info" label="School Info" showLabel={showFullNavigation} />
//               <NavItem to="/grading" label="Grading Schemes" showLabel={showFullNavigation} />
//               <NavItem to="/templates" label="Templates" showLabel={showFullNavigation} />
//               <NavItem to="/attendance-rules" label="Attendance Rules" showLabel={showFullNavigation} />
//               <NavItem to="/notifications" label="Notifications" showLabel={showFullNavigation} />
//               <NavItem to="/backup" label="Backup" showLabel={showFullNavigation} />
//             </NavSection>
            
//             <NavSection 
//               icon={<FiTool />}
//               label="Advanced"
//               showLabel={showFullNavigation}
//             >
//               <NavItem to="/users" label="User Management" showLabel={showFullNavigation} />
//               <NavItem to="/password-policy" label="Password Policy" showLabel={showFullNavigation} />
//               <NavItem to="/audit-logs" label="Audit Logs" showLabel={showFullNavigation} />
//             </NavSection>
//           </div>
          
//           {/* Bottom Navigation */}
//           <div className="mt-auto border-t border-gray-200 dark:border-gray-700 pt-2">
//             <NavItem 
//               to="/import-export" 
//               icon={<FiDatabase />}
//               label="Import/Export" 
//               showLabel={showFullNavigation}
//             />
//             <NavItem 
//               to="/help" 
//               icon={<FiHelpCircle />}
//               label="Help/Docs" 
//               showLabel={showFullNavigation}
//             />
//             <button
//               onClick={onLogout}
//               className={`flex items-center w-full p-2 rounded-md mb-1 transition-colors text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 ${
//                 showFullNavigation ? '' : 'justify-center'
//               }`}
//             >
//               <FiLogOut className={`text-lg ${showFullNavigation ? 'mr-3' : ''}`} />
//               {showFullNavigation && <span>Logout</span>}
//             </button>
//           </div>
//         </nav>
//       </div>
//     </aside>
//   );
// };

// const NavSection = ({ icon, label, children, showLabel }) => {
//   const [isOpen, setIsOpen] = useState(true);

//   return (
//     <div className="mb-1">
//       {showLabel ? (
//         <>
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="flex items-center justify-between w-full p-2 text-left rounded-md hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
//           >
//             <div className="flex items-center">
//               <span className="text-blue-600 dark:text-blue-400 text-lg mr-3">
//                 {icon}
//               </span>
//               <span className="text-gray-700 dark:text-gray-300">{label}</span>
//             </div>
//             {isOpen ? <FiChevronDown className="text-gray-500" /> : <FiChevronRight className="text-gray-500" />}
//           </button>
          
//           {isOpen && (
//             <div className="ml-8 pl-3 border-l-2 border-blue-200 dark:border-blue-800/50">
//               {children}
//             </div>
//           )}
//         </>
//       ) : (
//         <div className="flex justify-center p-2">
//           <span className="text-blue-600 dark:text-blue-400 text-lg">
//             {icon}
//           </span>
//         </div>
//       )}
//     </div>
//   );
// };

// const NavItem = ({ to, icon, label, showLabel }) => {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }) => 
//         `flex items-center p-2 rounded-md mb-1 transition-colors ${
//           isActive 
//             ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200 font-medium' 
//             : 'hover:bg-blue-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
//         } ${showLabel ? '' : 'justify-center'}`
//       }
//     >
//       <span className={`text-blue-600 dark:text-blue-400 text-lg ${showLabel ? 'mr-3' : ''}`}>
//         {icon}
//       </span>
//       {showLabel && <span>{label}</span>}
//     </NavLink>
//   );
// };

// export default Sidebar;



import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, FiBook, FiUsers, FiFileText, FiDollarSign, 
  FiSettings, FiTool, FiDatabase, FiHelpCircle, FiLogOut,
  FiChevronDown, FiChevronRight, FiMenu, FiX
} from 'react-icons/fi';

const Sidebar = ({ sidebarOpen, setSidebarOpen, onLogout }) => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const isDesktopView = window.innerWidth >= 768;
      setIsDesktop(isDesktopView);
      if (!isDesktopView) {
        setCollapsed(!sidebarOpen);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [sidebarOpen]);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
    if (!isDesktop) {
      setSidebarOpen(!sidebarOpen);
    }
  };

  const showFullNavigation = isDesktop ? !collapsed : sidebarOpen;
  const sidebarWidth = isDesktop ? (collapsed ? 'w-20' : 'w-64') : 'w-64';

  return (
    <>
      {/* Desktop Toggle Button */}
      {isDesktop && collapsed && (
        <button
          onClick={toggleCollapse}
          className="fixed left-0 top-4 z-40 p-2 ml-2 rounded-md bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          <FiMenu className="text-lg" />
        </button>
      )}

      <aside 
        className={`${sidebarWidth} bg-gradient-to-b from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 border-r border-gray-200 dark:border-gray-700 flex-shrink-0 transition-all duration-300 fixed h-full z-30 ${
          !isDesktop && !sidebarOpen ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="h-full overflow-y-auto flex flex-col">
          {/* Logo/Brand with Toggle Button */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-blue-600 text-white p-2 rounded-lg mr-3">
                <FiBook className="text-xl" />
              </div>
              {showFullNavigation && (
                <h1 className="text-xl font-bold text-gray-800 dark:text-white whitespace-nowrap">
                  EduCore
                </h1>
              )}
            </div>
            
            {isDesktop && showFullNavigation && (
              <button 
                onClick={toggleCollapse}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <FiX className="text-lg" />
              </button>
            )}
          </div>
          
          {/* Navigation */}
          <nav className="p-2 flex-1 flex flex-col">
            <div className="flex-1">
              <NavItem 
                to="/dashboard" 
                icon={<FiHome />}
                label="Dashboard" 
                showLabel={showFullNavigation}
              />
              
              <NavSection 
                icon={<FiBook />}
                label="Classes & Students"
                showLabel={showFullNavigation}
                isDesktop={isDesktop}
                collapsed={collapsed}
              >
                <NavItem to="/classes" label="All Classes" showLabel={showFullNavigation} />
                <NavItem to="/students" label="Student List" showLabel={showFullNavigation} />
                <NavItem to="/attendance" label="Attendance" showLabel={showFullNavigation} />
              </NavSection>
              
              <NavSection 
                icon={<FiFileText />}
                label="Exams & Marks"
                showLabel={showFullNavigation}
                isDesktop={isDesktop}
                collapsed={collapsed}
              >
                <NavItem to="/exams" label="Exams & Terms" showLabel={showFullNavigation} />
                <NavItem to="/marks-entry" label="Marks Entry" showLabel={showFullNavigation} />
                <NavItem to="/marksheets" label="Marksheets" showLabel={showFullNavigation} />
                <NavItem to="/certificates" label="Certificates" showLabel={showFullNavigation} />
              </NavSection>
              
              <NavSection 
                icon={<FiDollarSign />}
                label="Fees & Finance"
                showLabel={showFullNavigation}
                isDesktop={isDesktop}
                collapsed={collapsed}
              >
                <NavItem to="/fee-structure" label="Fee Structures" showLabel={showFullNavigation} />
                <NavItem to="/invoices" label="Invoices" showLabel={showFullNavigation} />
                <NavItem to="/payment-status" label="Payment Status" showLabel={showFullNavigation} />
                <NavItem to="/ledgers" label="Ledgers" showLabel={showFullNavigation} />
              </NavSection>
              
              <NavSection 
                icon={<FiUsers />}
                label="Staff Management"
                showLabel={showFullNavigation}
                isDesktop={isDesktop}
                collapsed={collapsed}
              >
                <NavItem to="/staff" label="Staff List" showLabel={showFullNavigation} />
                <NavItem to="/assign-classes" label="Assign Classes" showLabel={showFullNavigation} />
              </NavSection>
              
              <NavSection 
                icon={<FiSettings />}
                label="Settings"
                showLabel={showFullNavigation}
                isDesktop={isDesktop}
                collapsed={collapsed}
              >
                <NavItem to="/school-info" label="School Info" showLabel={showFullNavigation} />
                <NavItem to="/grading" label="Grading Schemes" showLabel={showFullNavigation} />
                <NavItem to="/templates" label="Templates" showLabel={showFullNavigation} />
                <NavItem to="/attendance-rules" label="Attendance Rules" showLabel={showFullNavigation} />
                <NavItem to="/notifications" label="Notifications" showLabel={showFullNavigation} />
                <NavItem to="/backup" label="Backup" showLabel={showFullNavigation} />
              </NavSection>
              
              <NavSection 
                icon={<FiTool />}
                label="Advanced"
                showLabel={showFullNavigation}
                isDesktop={isDesktop}
                collapsed={collapsed}
              >
                <NavItem to="/users" label="User Management" showLabel={showFullNavigation} />
                <NavItem to="/password-policy" label="Password Policy" showLabel={showFullNavigation} />
                <NavItem to="/audit-logs" label="Audit Logs" showLabel={showFullNavigation} />
              </NavSection>
            </div>
            
            {/* Bottom Navigation */}
            <div className="mt-auto border-t border-gray-200 dark:border-gray-700 pt-2 pb-17">
              <NavItem 
                to="/import-export" 
                icon={<FiDatabase />}
                label="Import/Export" 
                showLabel={showFullNavigation}
              />
              <NavItem 
                to="/help" 
                icon={<FiHelpCircle />}
                label="Help/Docs" 
                showLabel={showFullNavigation}
              />
              <button
                onClick={onLogout}
                className={`flex items-center w-full p-2 rounded-md mb-1 transition-colors text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 ${
                  showFullNavigation ? '' : 'justify-center'
                }`}
              >
                <FiLogOut className={`text-lg ${showFullNavigation ? 'mr-3' : ''}`} />
                {showFullNavigation && <span>Logout</span>}
              </button>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
};

const NavSection = ({ icon, label, children, showLabel, isDesktop, collapsed }) => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (isDesktop && collapsed) {
      setIsOpen(false);
    }
  }, [isDesktop, collapsed]);

  return (
    <div className="mb-1">
      {showLabel ? (
        <>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between w-full p-2 text-left rounded-md hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center">
              <span className="text-blue-600 dark:text-blue-400 text-lg mr-3">
                {icon}
              </span>
              <span className="text-gray-700 dark:text-gray-300">{label}</span>
            </div>
            {showLabel && (
              isOpen ? <FiChevronDown className="text-gray-500" /> : <FiChevronRight className="text-gray-500" />
            )}
          </button>
          
          {isOpen && showLabel && (
            <div className="ml-8 pl-3 border-l-2 border-blue-200 dark:border-blue-800/50">
              {children}
            </div>
          )}
        </>
      ) : (
        <div className="flex justify-center p-2">
          <span className="text-blue-600 dark:text-blue-400 text-lg">
            {icon}
          </span>
        </div>
      )}
    </div>
  );
};

const NavItem = ({ to, icon, label, showLabel }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => 
        `flex items-center p-2 rounded-md mb-1 transition-colors ${
          isActive 
            ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200 font-medium' 
            : 'hover:bg-blue-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
        } ${showLabel ? '' : 'justify-center'}`
      }
    >
      <span className={`text-blue-600 dark:text-blue-400 text-lg ${showLabel ? 'mr-3' : ''}`}>
        {icon}
      </span>
      {showLabel && <span>{label}</span>}
    </NavLink>
  );
};

export default Sidebar;