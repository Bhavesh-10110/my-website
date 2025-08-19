// Admin Controller
exports.getDashboard = (req, res) => {
  res.render('admin/dashboard', {
    title: 'Admin Dashboard',
    heading: 'Admin Dashboard',
    message: 'Hello from Admin page'
  });
};

exports.getManageResume = (req, res) => {
  res.render('admin/resume', {
    title: 'Manage Resume',
    heading: 'Manage Resume',
    message: 'Hello from Admin page'
  });
};

exports.getManageProjects = (req, res) => {
  res.render('admin/projects', {
    title: 'Manage Projects',
    heading: 'Manage Projects',
    message: 'Hello from Admin page'
  });
};

exports.getManageBlog = (req, res) => {
  res.render('admin/blog', {
    title: 'Manage Blog',
    heading: 'Manage Blog',
    message: 'Hello from Admin page'
  });
};
