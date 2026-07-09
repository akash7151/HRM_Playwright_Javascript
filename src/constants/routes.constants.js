const Routes = {
  LOGIN: '/web/index.php/auth/login',
  DASHBOARD: '/web/index.php/dashboard/index',
  ADMIN_USERS: '/web/index.php/admin/viewSystemUsers',
  PIM_EMPLOYEES: '/web/index.php/pim/viewEmployeeList',
  PIM_ADD_EMPLOYEE: '/web/index.php/pim/addEmployee',
  LEAVE: '/web/index.php/leave/viewLeaveList',
  LEAVE_APPLY: '/web/index.php/leave/applyLeave',
  TIME: '/web/index.php/time/viewEmployeeTimesheet',
  RECRUITMENT: '/web/index.php/recruitment/viewCandidates',
  PERFORMANCE: '/web/index.php/performance/searchEvaluatePerformanceReview',
  DIRECTORY: '/web/index.php/directory/viewDirectory',
  MAINTENANCE: '/web/index.php/maintenance/viewMaintenance',
  CLAIM: '/web/index.php/claim/viewClaimList',
  BUZZ: '/web/index.php/buzz/viewBuzz',
};

const ApiRoutes = {
  AUTH: '/auth/login',
  EMPLOYEES: '/pim/employees',
  USERS: '/admin/users',
  LEAVE: '/leave/leave-requests',
};

module.exports = { Routes, ApiRoutes };
