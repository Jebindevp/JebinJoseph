/**
 * THE DAILY DEVELOPER - PROJECT ARCHIVE & SUBMISSION SYSTEM
 * Manages dynamic project loading, filtering, search, modal preview,
 * live form editing, and LocalStorage persistence.
 */

// Default Showcase Projects Dataset (Ordered Chronologically by Year & Month)
const DEFAULT_PROJECTS = [
  {
    id: 'proj-2',
    title: 'Siva Prakasha Saba Trust',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Rajesh - Sunder - Jebin',
    date: 'Jan 2025',
    image: 'img/aa2.jpg',
    description: 'Empowering Communities. Creating Opportunities. Building a Better Future. Siva Prakasha Sabthis Team Work Project Trust is a community-focused organization committed to creating positive social change through teamwork, compassion, education, and sustainable development.',
    fullStory: 'We believe that meaningful change begins when people come together with a shared vision and a commitment to serve society. By bringing together volunteers, community members, well-wishers, professionals, and supporters, we aim to identify genuine community needs and develop practical initiatives that create a positive impact.Our work focuses on supporting individuals, families, children, young people, women, senior citizens, and vulnerable sections of society. Through various community initiatives, we strive to provide encouragement, awareness, resources, and opportunities to those who need them most.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://saivaprakashasabha.in/index.html',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-9',
    title: 'Smart To-Do & Task Organiser',
    category: 'dynamic',
    categories: ['dynamic', 'backend', 'fullstack'],
    categoryLabel: 'Dynamic Web',
    author: 'Jebin',
    date: 'Jan 2025',
    image: 'img/aa9.jpg',
    description: 'Smart To-Do & Task Organiser is a modern, responsive, and dynamic web-based task management platform designed to help users organize, manage, and track their daily tasks efficiently. The system provides individual user accounts with secure login functionality, allowing each user to maintain and manage their own personal tasks.',
    fullStory: 'The main objective of the project is to create a simple and effective digital platform for managing personal tasks and daily activities. Instead of maintaining tasks through notebooks or scattered applications, users can create an account and manage their tasks from a centralized web-based system.Each user can register and log in to their personal account. After authentication, users are provided with their own task management dashboard where they can create, edit, update, complete, and delete tasks.Tasks can contain important information such as task title, description, priority, category, due date, reminder, and completion status. Users can organize their tasks based on different categories and priorities, making it easier to focus on important activities.The responsive interface ensures that users can access and manage their tasks comfortably from desktop computers, tablets, and mobile devices.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery', 'Python', 'Django', 'Sql', 'API', 'Json'],
    demoUrl: '#',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-4',
    title: 'Wedding Event Management',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Jebin - Sherlin Sumi - Jenisha',
    date: 'May 2025',
    image: 'img/aa3.jpg',
    description: 'Wedding Event Management System is a dynamic web-based application designed to simplify and organize the complete wedding planning and management process. The system helps clients, event managers, vendors, and team members coordinate wedding activities efficiently from a single platform.',
    fullStory: 'The project focuses on making wedding planning more organized, interactive, and convenient by managing services such as venues, decorations, catering, photography, entertainment, invitations, guest details, budgets, and event schedules.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://jebindevp.github.io/wedding/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-1',
    title: 'Online Course E-Commerce Platform',
    category: 'ecommerce',
    categories: ['ecommerce', 'fullstack'],
    categoryLabel: 'E-Commerce Web',
    author: 'Jebin Joseph - Shenika - Jobin',
    date: 'June 2025',
    image: 'img/aa1.jpg',
    description: 'A full-featured e-learning and e-commerce platform developed as a team project using Django and Python, designed to provide a complete digital learning experience for instructors and students. The application enables instructors to create and manage online courses, organize lessons and learning materials, while students can browse courses, register, enroll, purchase courses, and track their learning progress through an intuitive interface.',
    fullStory: 'As part of the development team, I contributed to frontend and backend development, API integration, database operations, application functionality, testing, and debugging. The project follows a modular and maintainable architecture with responsive frontend interfaces, validated forms, secure authentication workflows, structured APIs, and reliable database-driven functionality.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Python', 'Django', 'SQL', 'MySQL', 'API', 'REST API', 'JSON'],
    demoUrl: 'https://clovion.org/elearningweb/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: true
  },
  {
    id: 'proj-7',
    title: 'Bible Story Educational',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Jebin',
    date: 'Aug 2025',
    image: 'img/aa7.jpg',
    description: 'In the beginning, God created the heavens and the earth. The earth was without form and darkness covered the deep. God spoke, and light appeared. He separated the light from the darkness and called them day and night.God then created the sky, the land, the seas, plants, trees, the sun, moon, and stars. He filled the waters with living creatures and the sky with birds. He created animals to live upon the earth.',
    fullStory: 'Bible Stories is a modern, responsive, and dynamic web-based platform designed to present inspiring and meaningful stories from the Bible in a simple and engaging format. The website allows users to explore different Bible stories, read detailed story content, understand important Bible references, and learn valuable moral and spiritual lessons from each story.The website contains stories from both the Old Testament and New Testament. Each story is presented with a meaningful title, Bible reference, detailed story content, and an important lesson or message. Users can explore well-known stories such as Creation, Noah and the Ark, Abraham, Joseph, Moses, David and Goliath, Daniel in the Lions. Den, Jonah and the Great Fish, the Good Samaritan, the Prodigal Son, the Birth of Jesus, the Crucifixion and Resurrection of Jesus, and many other important Bible stories.The website is designed with a visually appealing interface using Bible-themed imagery and story illustrations to make the content more engaging. Each story can be represented with a relevant image that helps users understand the theme before reading the complete story.The responsive design ensures that the website provides a smooth reading experience across desktop computers, tablets, and mobile devices. The layout, images, cards, navigation, and content automatically adapt to different screen sizes.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://jebindevp.github.io/Bible-Story.in/',
    repoUrl: 'https://github.com/example/pixel-gazette',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-5',
    title: 'UbaaldGym Dynamic Website',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Jebin',
    date: 'Nov 2025',
    image: 'img/aa12.jpg',
    description: 'UbaaldGym Fitness Portal is a modern, dynamic, and responsive fitness management website designed to provide gym members, fitness enthusiasts, trainers, and administrators with a complete digital platform for managing fitness-related activities. The website combines gym information, membership services, workout programs, trainer details, fitness schedules, online enquiries, membership registration, and dynamic content management within a single platform.',
    fullStory: 'The main objective of the UbaaldGym Fitness Portal is to provide users with an attractive and convenient online fitness experience while helping the gym manage its services and members efficiently. Visitors can explore the gym, learn about available programs, view trainers, check membership plans, explore workout activities, and submit membership or enquiry forms through the website.The portal is designed with a modern fitness-focused interface featuring responsive layouts, attractive animations, interactive cards, smooth scrolling, animated statistics, hover effects, image galleries, and dynamic sections. The website can be accessed smoothly from desktop computers, laptops, tablets, and mobile devices. ',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://jebindevp.github.io/UbaaldGym/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-6',
    title: 'RJA Electrical Solutions Electrical Service Booking',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Jebin',
    date: 'Dec 2025',
    image: 'img/aa6.jpg',
    description: 'RJA Electrical Solutions is a modern, responsive, and dynamic web-based electrical service booking website designed to connect customers with professional electrical services through a simple and convenient online platform. The website provides customers with information about available electrical services and allows them to submit service requests, select preferred services, provide their contact and location details, and request an appointment or quotation online.',
    fullStory: 'The main objective of the project is to create a professional digital presence for RJA Electrical Solutions while making the service booking process easier for customers. Instead of depending entirely on phone calls or manual enquiries, customers can visit the website, explore available electrical services, select the service they require, choose a preferred date and time, enter their details, and submit a booking request directly through the website.The website is developed as a single dynamic website, combining business information, service details, booking functionality, enquiry forms, contact information, and responsive interactive sections within one platform.Each booking can contain important information such as customer name, contact details, selected service, preferred date, preferred time, service location, customer message, booking date, and booking status.Customers can provide information about the type of work, property details, preferred service date, contact information, and additional requirements. If required, the form can also support image uploads so customers can share photographs of electrical panels, wiring, equipment, or other areas requiring attention.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://jebindevp.github.io/RJA.in/',
    repoUrl: 'https://github.com/example/pixel-gazette',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-8',
    title: 'Student Attendance & Tasks',
    category: 'backend',
    categories: ['backend', 'dynamic', 'fullstack'],
    categoryLabel: 'Backend',
    author: 'Jebin',
    date: 'March 2026',
    image: 'img/aa8.jpg',
    description: 'Student Attendance & Tasks is a modern, responsive, and dynamic web-based management system designed to help educational institutions manage student attendance and daily academic tasks efficiently. The system provides a centralized platform for maintaining student records, tracking attendance, managing assigned tasks, and monitoring academic activities.',
    fullStory: 'The main objective of the project is to simplify the process of managing student attendance and academic tasks through a single digital platform. Instead of depending on manual attendance registers and separate task records, teachers and administrators can maintain student information, record attendance, assign tasks, and monitor student activities in an organized manner.The system allows teachers to view student details and record daily attendance such as present, absent, late, or leave. Attendance information can be maintained based on students, classes, subjects, and dates, making it easier to review attendance history and identify regular attendance patterns.The dashboard provides an overview of important information such as total students, today attendance, absent students, pending tasks, completed tasks, and upcoming deadlines. This helps teachers quickly understand the current academic activities without checking individual records.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery', 'Python', 'Django', 'Sql', 'API', 'Json'],
    demoUrl: '#',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-11',
    title: 'Student Details',
    category: 'backend',
    categories: ['backend', 'dynamic', 'fullstack'],
    categoryLabel: 'Backend',
    author: 'Jebin',
    date: 'March 2026',
    image: 'img/aa13.jpg',
    description: 'Student Details is a modern, responsive, and dynamic web-based management system designed to help educational institutions manage student information efficiently. The system provides a centralized platform for maintaining student records, tracking attendance, managing assigned tasks, and monitoring academic activities.',
    fullStory: 'The main objective of the project is to simplify the process of managing student details through a single digital platform. Instead of depending on manual registers and separate records, teachers and administrators can maintain student information, record attendance, assign tasks, and monitor student activities in an organized manner.The system allows teachers to view student details and record daily attendance such as present, absent, late, or leave. Attendance information can be maintained based on students, classes, subjects, and dates, making it easier to review attendance history and identify regular attendance patterns.The dashboard provides an overview of important information such as total students, today attendance, absent students, pending tasks, completed tasks, and upcoming deadlines. This helps teachers quickly understand the current academic activities without checking individual records.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery', 'Python', 'Django', 'Sql', 'API', 'Json'],
    demoUrl: '#',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-3',
    title: 'SR Indian Computers Portal E-Commerce & Student Management Portal ',
    category: 'ecommerce',
    categories: ['ecommerce', 'fullstack'],
    categoryLabel: 'E-Commerce Web',
    author: 'Jebin',
    date: 'Aug 2026',
    image: 'img/aa4.jpg',
    description: 'SR Indian Computers Portal is a dynamic and responsive web-based E-Commerce and Student Management Portal developed to provide a complete digital platform for students, educational institutions, staff members, and administrators. The main purpose of the system is to bring academic services, student management, educational resources, online applications, and e-commerce functionality together within a single, modern, and user-friendly platform.The portal is designed to simplify the daily activities of students and educational institutions by reducing manual processes and providing digital access to important services. ',
    fullStory: 'The Student Portal provides access to the Dashboard, Profile, Books, Orders, Quizzes, Attendance, Tasks, Applications, Payments, and Notifications. This gives students a complete digital environment for managing their academic and portal activities.The Admin Portal provides access to the Dashboard, Students, Staff, Books, Orders, Payments, Applications, Quizzes, Attendance, Tasks, Assignments, Notifications, and Reports. Through this portal, administrators can manage and monitor the complete system.The portal provides students with convenient access to their academic and personal information from a single dashboard.Students can create and manage their personal profiles, access their academic information, purchase books through the online store, participate in online quizzes, monitor their attendance, view and submit tasks or assignments, make payments, and submit online applications. At the same time, administrators and staff members can manage students, staff, books, payments, applications, quizzes, attendance, tasks, and other important activities through a centralized administrative dashboard. It allows them to purchase educational books, attend quizzes, monitor attendance, manage tasks, submit applications, and view payments without depending entirely on manual processes.For educational institutions, the system provides centralized management of students, staff, books, applications, payments, quizzes, attendance, and academic activities. The dynamic administration system makes it easier to maintain accurate records and update information in real time.The SR Indian Computers Portal combines e-commerce and educational management into one complete platform. Its major capabilities include a modern responsive interface, personalized student dashboard, administrative dashboard, online book store, online quizzes, attendance management, task and assignment management, student and staff management, online applications, payment management, dynamic content management, search and filtering, responsive animations, mobile-friendly pages, and role-based access.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery', 'Python', 'Django', 'Sql', 'API', 'Json'],
    demoUrl: 'https://www.srindiancomputers.in/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: true
  },
  {
    id: 'proj-10',
    title: 'Government Exam Quiz & Typing Test',
    category: 'dynamic',
    categories: ['dynamic', 'backend', 'fullstack'],
    categoryLabel: 'Dynamic Web',
    author: 'Jebin',
    date: 'Aug 2026',
    image: 'img/aa10.jpg',
    description: 'Government Exam Quiz & Typing Test is a modern, responsive, and dynamic web-based examination platform designed to help users prepare for government competitive exams through online quizzes, timed tests, marks calculation, and typing speed practice.',
    fullStory: 'The main objective of the project is to create a single online platform where users can register, log in, maintain their profile, attend government exam-based quizzes, and practice typing skills in a structured and interactive environment.Users can create an account through the signup page and log in using their personal credentials. After login, users can access their profile and view their exam activities and performance.The quiz section provides multiple-choice questions based on different government examination subjects. Users can attend an exam within a specified time limit, select their answers, and move between questions during the examination.A countdown timer is displayed while the exam is in progress. When the allotted time ends, the examination is automatically submitted. The system evaluates the answers and displays the users total marks, number of correct answers, incorrect answers, and overall performance.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery', 'Python', 'Django', 'Sql', 'API', 'Json'],
    demoUrl: '#',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-12',
    title: 'Smart Parking Static Website',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Jebin',
    date: 'Oct 2026',
    image: 'img/aa16.jpg',
    description: 'Smart Parking Static Website is a modern, responsive frontend static website designed for parking facilities to showcase available parking zones, hourly and monthly tariff plans, vehicle safety features, and online slot enquiry options in a clean and user-friendly interface.',
    fullStory: 'The main objective of the Smart Parking Static Website is to provide a clear and reliable digital presence for vehicle parking services. Visitors can explore parking slot categories for two-wheelers, cars, and commercial vehicles, view transparent pricing plans, check facility amenities such as 24/7 CCTV surveillance and EV charging bays, and locate the parking hub easily. Built as a lightweight static frontend using semantic HTML5, CSS3, Bootstrap 5, JavaScript, and jQuery, the website delivers fast page loads, smooth section navigation, interactive pricing tabs, and full responsiveness across desktop, tablet, and mobile screens.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://jebindevp.github.io/Parking/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-13',
    title: 'Computer Center Static Website',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Jebin',
    date: 'Nov 2026',
    image: 'img/aa15.jpg',
    description: 'Computer Center Static Website is a responsive static frontend website crafted for a computer education and training institute to present technical courses, batch schedules, lab infrastructure, certification programs, and student admission enquiries.',
    fullStory: 'The Computer Center Static Website is designed to help prospective students and parents easily explore computer training programs including Office Automation, Tally, Python Programming, Web Design, and Typewriting courses. It features dedicated sections for course syllabi, experienced faculty profiles, modern lab facilities, student testimonials, photo galleries, and an admission enquiry section with location details. Engineered with clean HTML5, CSS3, Bootstrap 5, JavaScript, and jQuery, the static website ensures fast performance, clear typography, interactive course filter cards, and seamless viewing on desktop, tablet, and mobile devices.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://jebindevp.github.io/center/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-15',
    title: 'Plumbing Shop Billing Software',
    category: 'fullstack',
    categories: ['fullstack', 'backend', 'dynamic'],
    categoryLabel: 'Full-Stack Development',
    author: 'Jebin',
    date: 'Nov 2026',
    image: 'img/aa18.jpg',
    description: 'Plumbing Shop Billing Software is a dynamic full-stack web-based billing and inventory management system built with Python and Django to help plumbing and hardware stores generate invoices, manage pipe and fitting stock, track customer bills, and monitor daily sales.',
    fullStory: 'The Plumbing Shop Billing Software streamlines daily counter billing and stock management for plumbing supply shops. Staff and administrators can add and categorize plumbing items such as PVC pipes, elbows, valves, taps, and sanitary fittings, track available stock quantities, create itemized customer invoices with automatic tax and discount calculations, and print or export bills instantly. Powered by Python, Django, SQL/MySQL, REST APIs, and a responsive Bootstrap 5 interface, the system replaces manual paper ledgers with fast, accurate, and searchable billing records.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery', 'Python', 'Django', 'SQL', 'API', 'JSON'],
    demoUrl: '#',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-14',
    title: 'Pattasu Skyshot Static Website',
    category: 'static',
    categoryLabel: 'Static Web',
    author: 'Jebin',
    date: 'Dec 2026',
    image: 'img/aa17.jpg',
    description: 'Pattasu Skyshot Static Website is a vibrant, responsive frontend static website designed for a fireworks and skyshot store to showcase aerial skyshots, crackers categories, festive combo packs, safety guidelines, and quick customer enquiry options.',
    fullStory: 'The main objective of the Pattasu Skyshot Static Website is to provide an engaging and visually festive online catalog for fireworks and skyshot products. Customers can browse product categories including aerial skyshots, sparklers, flower pots, rockets, and festival gift boxes, view transparent pricing and specifications, and place enquiries smoothly. Built with clean HTML5, CSS3, Bootstrap 5, JavaScript, and jQuery, the site delivers fast loading times, interactive category filtering, smooth animations, and full responsiveness across desktop, tablet, and mobile devices.',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
    demoUrl: 'https://jebindevp.github.io/fireworks/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: false
  }
];

class ProjectManager {
  constructor() {
    this.storageKey = 'newspaper_portfolio_custom_projects';
    this.projects = [];
    this.currentFilter = 'all';
    this.searchQuery = '';
    this.currentUploadImage = null;

    this.init();
  }

  init() {
    this.loadProjects();
    this.renderProjects();
    this.bindEvents();
    this.setupLivePreview();
  }

  // Load merged list from defaults + localStorage
  loadProjects() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      const userProjects = stored ? JSON.parse(stored) : [];
      this.projects = [...userProjects, ...DEFAULT_PROJECTS];
    } catch (e) {
      console.warn('LocalStorage unavailable, using default project archives.', e);
      this.projects = [...DEFAULT_PROJECTS];
    }
  }

  saveCustomProject(newProj) {
    try {
      const stored = localStorage.getItem(this.storageKey);
      const userProjects = stored ? JSON.parse(stored) : [];
      userProjects.unshift(newProj);
      localStorage.setItem(this.storageKey, JSON.stringify(userProjects));
      this.loadProjects();
      this.renderProjects();
      return true;
    } catch (e) {
      console.error('Failed to save project:', e);
      return false;
    }
  }

  deleteCustomProject(projectId) {
    try {
      const stored = localStorage.getItem(this.storageKey);
      let userProjects = stored ? JSON.parse(stored) : [];
      userProjects = userProjects.filter(p => p.id !== projectId);
      localStorage.setItem(this.storageKey, JSON.stringify(userProjects));
      this.loadProjects();
      this.renderProjects();
      return true;
    } catch (e) {
      console.error('Failed to delete project:', e);
      return false;
    }
  }

  getFilteredProjects() {
    return this.projects.filter(p => {
      // Category filter
      let matchesCat = true;
      if (this.currentFilter === 'user-submitted') {
        matchesCat = p.isUserSubmitted === true;
      } else if (this.currentFilter !== 'all') {
        matchesCat = p.category === this.currentFilter || (Array.isArray(p.categories) && p.categories.includes(this.currentFilter));
      }

      // Search filter
      let matchesSearch = true;
      if (this.searchQuery.trim() !== '') {
        const q = this.searchQuery.trim().toLowerCase();
        const inTitle = (p.title || '').toLowerCase().includes(q);
        const inDesc = (p.description || '').toLowerCase().includes(q);
        const inStory = (p.fullStory || '').toLowerCase().includes(q);
        const inTags = (p.tags || []).some(t => t.toLowerCase().includes(q));
        const inAuthor = (p.author || '').toLowerCase().includes(q);
        const inDate = (p.date || '').toLowerCase().includes(q);
        const inCategory = (p.categoryLabel || '').toLowerCase().includes(q);
        matchesSearch = inTitle || inDesc || inStory || inTags || inAuthor || inDate || inCategory;
      }

      return matchesCat && matchesSearch;
    });
  }

  renderProjects() {
    const grid = document.getElementById('projectArchiveGrid');
    const emptyState = document.getElementById('projectEmptyState');
    if (!grid) return;

    const filtered = this.getFilteredProjects();

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('d-none');
      return;
    }

    if (emptyState) emptyState.classList.add('d-none');

    grid.innerHTML = filtered.map(p => this.createProjectCardHTML(p)).join('');

    // Attach click listeners to cards
    grid.querySelectorAll('.btn-read-story').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.openProjectModal(id);
      });
    });

    grid.querySelectorAll('.btn-delete-proj').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        if (confirm('Are you sure you wish to remove this custom story from the Gazette archives?')) {
          this.deleteCustomProject(id);
          window.appSound && window.appSound.playBell();
          window.showToast && window.showToast('Article redacted from the archives.');
        }
      });
    });
  }

  createProjectCardHTML(p) {
    const defaultPlaceholder = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80';
    const imgSrc = p.image || defaultPlaceholder;
    const tagsHTML = (p.tags || []).map(t => `<span class="press-tag">${t}</span>`).join(' ');

    return `
      <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
        <article class="newspaper-project-card" id="${p.id}">
          ${p.isUserSubmitted ? '<span class="user-submitted-badge"><i class="bi bi-person-fill"></i> User Submitted</span>' : ''}
          ${p.featured ? '<span class="vintage-stamp vintage-stamp-featured position-absolute" style="top: 10px; right: 10px; z-index:4;">TOP STORY</span>' : ''}

          <div class="project-card-header">
            <span class="project-card-category">${p.categoryLabel || p.category.toUpperCase()} • ${p.date || 'SPECIAL DISPATCH'}</span>
            <h3 class="project-card-title">${this.escapeHTML(p.title)}</h3>
            <div class="article-byline mt-1 mb-0" style="font-size: 0.76rem;">
              <span>By ${this.escapeHTML(p.author || 'Staff Writer')}</span>
            </div>
          </div>

          <div class="project-image-wrapper">
            <img src="${imgSrc}" alt="${this.escapeHTML(p.title)}" class="project-card-img" loading="lazy" onerror="this.src='${defaultPlaceholder}'">
          </div>

          <div class="project-card-body">
            <p class="project-card-desc">${this.escapeHTML(p.description)}</p>
            <div class="chronicle-tags mb-3">
              ${tagsHTML}
            </div>
          </div>

          <div class="project-card-footer">
            <button class="btn-card-action btn-read-story" data-id="${p.id}" title="Read Full Article">
              <i class="bi bi-newspaper"></i> Read Full Story
            </button>
            <div class="d-flex gap-2">
              ${p.demoUrl ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn-card-action demo-link" title="Live Demonstration"><i class="bi bi-box-arrow-up-right"></i> Live Wire</a>` : ''}
              ${p.repoUrl ? `<a href="${p.repoUrl}" target="_blank" rel="noopener" class="btn-card-action" title="View Source Code"><i class="bi bi-github"></i> Source</a>` : ''}
              ${p.isUserSubmitted ? `<button class="btn-card-action btn-delete-proj text-danger" data-id="${p.id}" title="Delete Custom Project"><i class="bi bi-trash"></i></button>` : ''}
            </div>
          </div>
        </article>
      </div>
    `;
  }

  openProjectModal(id) {
    const proj = this.projects.find(p => p.id === id);
    if (!proj) return;

    const modalTitle = document.getElementById('projectModalTitle');
    const modalCategory = document.getElementById('projectModalCategory');
    const modalByline = document.getElementById('projectModalByline');
    const modalImg = document.getElementById('projectModalImg');
    const modalStory = document.getElementById('projectModalStory');
    const modalTags = document.getElementById('projectModalTags');
    const modalLiveBtn = document.getElementById('projectModalLiveBtn');
    const modalRepoBtn = document.getElementById('projectModalRepoBtn');

    if (modalTitle) modalTitle.textContent = proj.title;
    if (modalCategory) modalCategory.textContent = `${proj.categoryLabel || proj.category.toUpperCase()} • EDITION ARCHIVE`;
    if (modalByline) modalByline.innerHTML = `By <strong>${this.escapeHTML(proj.author || 'Staff Journalist')}</strong> • Dispatched: ${proj.date || 'Current Issue'}`;
    if (modalImg) {
      modalImg.src = proj.image || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80';
      modalImg.alt = proj.title;
    }
    if (modalStory) {
      modalStory.innerHTML = `
        <p class="drop-cap drop-cap-red article-col-text mb-3">${this.escapeHTML(proj.description)}</p>
        <p class="article-col-text">${this.escapeHTML(proj.fullStory || proj.description)}</p>
      `;
    }
    if (modalTags) {
      modalTags.innerHTML = (proj.tags || []).map(t => `<span class="press-tag">${t}</span>`).join(' ');
    }
    if (modalLiveBtn) {
      if (proj.demoUrl) {
        modalLiveBtn.href = proj.demoUrl;
        modalLiveBtn.classList.remove('d-none');
      } else {
        modalLiveBtn.classList.add('d-none');
      }
    }
    if (modalRepoBtn) {
      if (proj.repoUrl) {
        modalRepoBtn.href = proj.repoUrl;
        modalRepoBtn.classList.remove('d-none');
      } else {
        modalRepoBtn.classList.add('d-none');
      }
    }

    const modalEl = document.getElementById('newspaperProjectModal');
    if (modalEl && window.bootstrap) {
      const bsModal = new bootstrap.Modal(modalEl);
      bsModal.show();
      window.appSound && window.appSound.playRustle();
    }
  }

  bindEvents() {
    // Filter tabs
    const filterBtns = document.querySelectorAll('.btn-filter-tab');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        this.currentFilter = e.currentTarget.getAttribute('data-filter') || 'all';
        window.appSound && window.appSound.playKey();
        this.renderProjects();
      });
    });

    // Search input & clear button
    const searchInput = document.getElementById('projectSearchInput');
    const clearSearchBtn = document.getElementById('btnClearProjectSearch');
    const updateClearBtn = (val) => {
      if (!clearSearchBtn) return;
      if (val.trim().length > 0) clearSearchBtn.classList.remove('d-none');
      else clearSearchBtn.classList.add('d-none');
    };

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        updateClearBtn(this.searchQuery);
        this.renderProjects();
      });

      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.searchQuery !== '') {
          this.searchQuery = '';
          searchInput.value = '';
          updateClearBtn('');
          this.renderProjects();
        }
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        this.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        updateClearBtn('');
        window.appSound && window.appSound.playKey();
        this.renderProjects();
      });
    }

    // Reset Archive Filters
    const resetBtn = document.getElementById('btnResetFilter');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.currentFilter = 'all';
        this.searchQuery = '';
        if (searchInput) searchInput.value = '';
        updateClearBtn('');
        filterBtns.forEach(b => {
          if (b.getAttribute('data-filter') === 'all') b.classList.add('active');
          else b.classList.remove('active');
        });
        this.renderProjects();
      });
    }

    // Copy tracking details button for Project Submission Modal
    const copyProjWireBtn = document.getElementById('btnCopyProjWireDetails');
    if (copyProjWireBtn) {
      copyProjWireBtn.addEventListener('click', () => {
        if (this.lastSubmissionDetails) {
          navigator.clipboard.writeText(this.lastSubmissionDetails).then(() => {
            window.showToast && window.showToast('📋 Full submission details copied to clipboard!');
            window.appSound && window.appSound.playKey();
          });
        }
      });
    }

    // Form Submission for Upload My Project
    const uploadForm = document.getElementById('submitProjectForm');
    if (uploadForm) {
      uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleProjectFormSubmit();
      });
    }

    // Reset Form button
    const clearFormBtn = document.getElementById('btnClearProjectForm');
    if (clearFormBtn) {
      clearFormBtn.addEventListener('click', () => {
        uploadForm.reset();
        this.currentUploadImage = null;
        const fileNameEl = document.getElementById('dropzoneFileName');
        if (fileNameEl) fileNameEl.textContent = 'Drag and drop blueprint/screenshot here, or click to browse files';
        this.updateLivePreview();
        window.appSound && window.appSound.playKey();
      });
    }

    // File Dropzone / Upload
    const fileInput = document.getElementById('projFileInput');
    const dropzone = document.getElementById('projImageDropzone');
    const urlInput = document.getElementById('projImageUrl');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());

      ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropzone.classList.add('dragover');
        }, false);
      });

      ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
        }, false);
      });

      dropzone.addEventListener('drop', (e) => {
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          this.handleImageFile(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          this.handleImageFile(e.target.files[0]);
        }
      });
    }

    if (urlInput) {
      urlInput.addEventListener('input', (e) => {
        if (e.target.value.trim() !== '') {
          this.currentUploadImage = e.target.value.trim();
          this.updateLivePreview();
        }
      });
    }
  }

  handleImageFile(file) {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, WebP, etc.)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this.currentUploadImage = e.target.result;
      const label = document.getElementById('dropzoneFileName');
      if (label) label.textContent = `Attached: ${file.name} (${Math.round(file.size / 1024)} KB)`;
      this.updateLivePreview();
      window.appSound && window.appSound.playRustle();
    };
    reader.readAsDataURL(file);
  }

  setupLivePreview() {
    const inputs = [
      'projTitle', 'projCategory', 'projAuthor', 'projMobile', 'projEmail', 
      'projAddress', 'projPincode', 'projDesc', 'projFullStory', 'projTags', 
      'projDemoUrl', 'projRepoUrl', 'projImageUrl'
    ];
    inputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        ['input', 'change', 'keyup', 'paste'].forEach(evt => {
          el.addEventListener(evt, () => this.updateLivePreview());
        });
      }
    });
    this.updateLivePreview();
  }

  updateLivePreview() {
    const titleVal = document.getElementById('projTitle')?.value.trim();
    const title = titleVal || 'Title of Your Masterpiece Project';

    const categorySelect = document.getElementById('projCategory');
    const categoryName = categorySelect?.selectedOptions[0]?.text || 'Static Website';

    const authorVal = document.getElementById('projAuthor')?.value.trim();
    const author = authorVal || 'Your Name / Byline';

    const descVal = document.getElementById('projDesc')?.value.trim();
    const desc = descVal || 'A brief editorial summary explaining the problem solved, tech architecture, and key performance accomplishments.';

    const rawTags = document.getElementById('projTags')?.value.trim() || 'HTML5, CSS3, JavaScript, Bootstrap 5, Python, Django, TypeScript, React, REST API, SQL';
    const tags = rawTags.split(',').map(t => t.trim()).filter(t => t.length > 0);

    const imageUrl = document.getElementById('projImageUrl')?.value.trim();
    const demoUrl = document.getElementById('projDemoUrl')?.value.trim();
    const repoUrl = document.getElementById('projRepoUrl')?.value.trim();

    const prevTitle = document.getElementById('previewCardTitle');
    const prevCat = document.getElementById('previewCardCategory');
    const prevAuthor = document.getElementById('previewCardAuthor');
    const prevDesc = document.getElementById('previewCardDesc');
    const prevTags = document.getElementById('previewCardTags');
    const prevImg = document.getElementById('previewCardImg');
    const prevDemoBtn = document.getElementById('previewCardDemoBtn');
    const prevRepoBtn = document.getElementById('previewCardRepoBtn');

    if (prevTitle) prevTitle.textContent = title;
    if (prevCat) prevCat.textContent = `${categoryName.toUpperCase()} • IN PRODUCTION`;
    if (prevAuthor) prevAuthor.textContent = `By ${author}`;
    if (prevDesc) prevDesc.textContent = desc;
    if (prevTags) {
      prevTags.innerHTML = tags.map(t => `<span class="press-tag">${this.escapeHTML(t)}</span>`).join(' ');
    }
    if (prevImg) {
      prevImg.src = this.currentUploadImage || imageUrl || 'img/submit_project.jpg';
    }
    if (prevDemoBtn) {
      if (demoUrl) {
        prevDemoBtn.classList.remove('d-none');
        prevDemoBtn.href = demoUrl;
      } else {
        prevDemoBtn.classList.add('d-none');
        prevDemoBtn.removeAttribute('href');
      }
    }
    if (prevRepoBtn) {
      if (repoUrl) {
        prevRepoBtn.classList.remove('d-none');
        prevRepoBtn.href = repoUrl;
      } else {
        prevRepoBtn.classList.add('d-none');
        prevRepoBtn.removeAttribute('href');
      }
    }
  }

  handleProjectFormSubmit() {
    const author = document.getElementById('projAuthor')?.value.trim();
    const mobile = document.getElementById('projMobile')?.value.trim();
    const email = document.getElementById('projEmail')?.value.trim();
    const address = document.getElementById('projAddress')?.value.trim();
    const pincode = document.getElementById('projPincode')?.value.trim();
    const title = document.getElementById('projTitle')?.value.trim();
    const category = document.getElementById('projCategory')?.value || 'webapp';
    const categoryLabel = document.getElementById('projCategory')?.selectedOptions[0]?.text || 'Web Application';
    const rawTags = document.getElementById('projTags')?.value.trim();
    const desc = document.getElementById('projDesc')?.value.trim();
    const fullStory = document.getElementById('projFullStory')?.value.trim() || desc;
    const demoUrl = document.getElementById('projDemoUrl')?.value.trim();
    const repoUrl = document.getElementById('projRepoUrl')?.value.trim();
    const imageUrl = document.getElementById('projImageUrl')?.value.trim();

    // Validation
    if (!author || !mobile || !email || !address || !pincode || !title || !desc || !rawTags) {
      alert('Please fill in all required fields: Name, Mobile No, Gmail, Address, Pincode, Title, Languages Used, and Summary.');
      return;
    }

    const tags = rawTags.split(',').map(t => t.trim()).filter(t => t.length > 0);
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();
    const timestampStr = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
    const wireId = 'GAZETTE-SUB-' + Math.floor(100000 + Math.random() * 900000);
    const targetWhatsAppNumber = '919487851243';

    // Build structured WhatsApp message
    const waMessage = 
`📰 *NEW PROJECT SUBMISSION - SHOWCASE GAZETTE*
━━━━━━━━━━━━━━━━━━━━
👤 *CONTRIBUTOR / SUBMITTER DETAILS:*
• *Name:* ${author}
• *Mobile No:* ${mobile}
• *Gmail / Email:* ${email}
• *Address:* ${address}
• *Pincode:* ${pincode}

📁 *PROJECT INFORMATION:*
• *Project Title:* ${title}
• *Section Category:* ${categoryLabel}
• *Languages / Tech Stack:* ${tags.join(', ')}

📝 *BRIEF EDITORIAL SUMMARY:*
${desc}

${fullStory && fullStory !== desc ? `🏛️ *TECHNICAL ARCHITECTURE / STORY:*\n${fullStory}\n\n` : ''}🔗 *PROJECT LINKS & BLUEPRINT:*
• *Live Demo URL:* ${demoUrl || 'N/A'}
• *Source Code Repo:* ${repoUrl || 'N/A'}
• *Blueprint / Image:* ${this.currentUploadImage ? (this.currentUploadImage.startsWith('data:') ? '[Attached Local Image Asset]' : this.currentUploadImage) : (imageUrl || 'N/A')}

📅 *Dispatched:* ${timestampStr}
🔖 *Dispatch Ref:* ${wireId}
━━━━━━━━━━━━━━━━━━━━`;

    this.lastSubmissionDetails = waMessage;

    // Build WhatsApp URL
    const waUrl = `https://api.whatsapp.com/send?phone=${targetWhatsAppNumber}&text=${encodeURIComponent(waMessage)}`;

    // Create local project record for Gazette showcase
    const newProject = {
      id: 'custom-' + Date.now(),
      title,
      category,
      categoryLabel,
      author,
      mobile,
      email,
      address,
      pincode,
      date: dateStr,
      image: this.currentUploadImage || imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      description: desc,
      fullStory,
      tags,
      demoUrl: demoUrl || '',
      repoUrl: repoUrl || '',
      isUserSubmitted: true,
      featured: true
    };

    // Save project locally
    this.saveCustomProject(newProject);

    // Populate Receipt Modal
    const rWireId = document.getElementById('receiptProjWireId');
    const rAuthor = document.getElementById('receiptProjAuthor');
    const rMobile = document.getElementById('receiptProjMobile');
    const rEmail = document.getElementById('receiptProjEmail');
    const rPincode = document.getElementById('receiptProjPincode');
    const rAddress = document.getElementById('receiptProjAddress');
    const rTitle = document.getElementById('receiptProjTitle');
    const rCategory = document.getElementById('receiptProjCategory');
    const rTags = document.getElementById('receiptProjTags');
    const rDemo = document.getElementById('receiptProjDemo');
    const rRepo = document.getElementById('receiptProjRepo');
    const rDesc = document.getElementById('receiptProjDesc');
    const rTimestamp = document.getElementById('receiptProjTimestamp');
    const rWaBtn = document.getElementById('btnDirectWhatsAppChat');

    if (rWireId) rWireId.textContent = wireId;
    if (rAuthor) rAuthor.textContent = author;
    if (rMobile) rMobile.textContent = mobile;
    if (rEmail) rEmail.textContent = email;
    if (rPincode) rPincode.textContent = pincode;
    if (rAddress) rAddress.textContent = address;
    if (rTitle) rTitle.textContent = title;
    if (rCategory) rCategory.textContent = categoryLabel;
    if (rTags) rTags.textContent = tags.join(', ');
    if (rDemo) rDemo.textContent = demoUrl || 'None';
    if (rRepo) rRepo.textContent = repoUrl || 'None';
    if (rDesc) rDesc.textContent = desc;
    if (rTimestamp) rTimestamp.textContent = timestampStr;
    if (rWaBtn) rWaBtn.href = waUrl;

    // Trigger WhatsApp Window
    try {
      window.open(waUrl, '_blank');
    } catch (err) {
      console.warn('Popup blocked by browser:', err);
    }

    // Play sounds & display confirmation
    window.appSound && window.appSound.playBell();
    window.showToast && window.showToast(`📰 Dispatched to WhatsApp (+91 9487851243) & Gazette Archives! Ref: ${wireId}`);

    // Show Confirmation Receipt Modal
    const modalEl = document.getElementById('projectSubmissionReceiptModal');
    if (modalEl && window.bootstrap) {
      const bsModal = new bootstrap.Modal(modalEl);
      bsModal.show();
    }

    // Reset form
    document.getElementById('submitProjectForm')?.reset();
    this.currentUploadImage = null;
    const fileNameEl = document.getElementById('dropzoneFileName');
    if (fileNameEl) fileNameEl.textContent = 'Drag and drop blueprint/screenshot here, or click to browse files';
    this.updateLivePreview();
  }

  escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
}

// Instantiate on DOM load
window.addEventListener('DOMContentLoaded', () => {
  window.projectArchive = new ProjectManager();
});
