// Home Controller
exports.getHome = (req, res) => {
  res.render('home', {
    title: 'Personal Portfolio',
    heading: 'Welcome to My Portfolio',
    message: 'Hello from Home page'
  });
};

exports.getAbout = (req, res) => {
  res.render('about', {
    title: 'About Me',
    heading: 'About Me',
    message: 'Hello from About page'
  });
};

exports.getProjects = (req, res) => {
  res.render('projects', {
    title: 'My Projects',
    heading: 'My Projects',
    message: 'Hello from Projects page'
  });
};

exports.getResume = (req, res) => {
  res.render('resume', {
    title: 'My Resume',
    heading: 'My Resume',
    message: 'Hello from Resume page'
  });
};

exports.getBlog = (req, res) => {
  res.render('blog', {
    title: 'Blog',
    heading: 'My Blog',
    message: 'Hello from Blog page'
  });
};

exports.getContact = (req, res) => {
  res.render('contact', {
    title: 'Contact Me',
    heading: 'Contact Me',
    message: 'Hello from Contact page'
  });
};
