/**
 * THE DAILY DEVELOPER - PROJECT ARCHIVE & SUBMISSION SYSTEM
 * Manages dynamic project loading, filtering, search, modal preview,
 * live form editing, and LocalStorage persistence.
 */

// Default Showcase Projects Dataset
const DEFAULT_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Online Course E-Commerce Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack System',
    author: 'Jebin Joseph - Shenika - Jobin',
    date: 'June - 2025',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    description: 'A full-featured e-learning and e-commerce platform developed as a team project using Django and Python, designed to provide a complete digital learning experience for instructors and students. The application enables instructors to create and manage online courses, organize lessons and learning materials, while students can browse courses, register, enroll, purchase courses, and track their learning progress through an intuitive interface.',
    fullStory: 'As part of the development team, I contributed to frontend and backend development, API integration, database operations, application functionality, testing, and debugging. The project follows a modular and maintainable architecture with responsive frontend interfaces, validated forms, secure authentication workflows, structured APIs, and reliable database-driven functionality.',
    tags: ['HTML5',
    'CSS3',
    'JavaScript',
    'Bootstrap 5',
    'Python', 
    'Django',
    'SQL',
    'MySQL',
    'API',
    'REST API',
    'JSON'],
    demoUrl: 'https://clovion.org/elearningweb/',
    repoUrl: '#',
    isUserSubmitted: false,
    featured: true
  },
  {
    id: 'proj-2',
    title: 'ChronoType: Vintage Mechanical Typography Studio',
    category: 'frontend',
    categoryLabel: 'Frontend & UI/UX',
    author: 'UI/UX Special Correspondent',
    date: 'AUGUST 2025',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=800&q=80',
    description: 'A browser-based retro typesetting studio simulating linotype and letterpress mechanical movements with CSS 3D transforms and Web Audio tactile synthesis.',
    fullStory: 'ChronoType is a tribute to historic print journalism and hot-metal typesetting. Built with vanilla JavaScript and CSS Grid, it allows designers to lay out vintage broadsheets, adjust leadings and letter-spacings with real-time paper grain rendering, and export to high-resolution SVG or print-ready PDF.',
    tags: ['JavaScript', 'Canvas API', 'Web Audio', 'CSS 3D', 'Bootstrap 5'],
    demoUrl: 'https://example.com/demo/chronotype',
    repoUrl: 'https://github.com/example/chronotype-studio',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-3',
    title: 'OmniSynthesize: Generative Multimodal AI Console',
    category: 'webapp',
    categoryLabel: 'Web Application',
    author: 'AI Engineering Bureau',
    date: 'DECEMBER 2025',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    description: 'Interactive AI workplace assistant capable of streaming tokenized code generations, diagram visual parsing, and voice-prompted data pipeline synthesis.',
    fullStory: 'OmniSynthesize integrates large language model APIs with client-side WebAssembly execution sandboxes. Users can inspect token probabilities, edit AST trees in real-time, and run generated Python scripts directly in an isolated browser environment.',
    tags: ['Next.js', 'TypeScript', 'Gemini API', 'Tailwind', 'WebAssembly'],
    demoUrl: 'https://example.com/demo/omnisynthesize',
    repoUrl: 'https://github.com/example/omnisynthesize-ai',
    isUserSubmitted: false,
    featured: true
  },
  {
    id: 'proj-4',
    title: 'NexusCommerce: Headless eCommerce Architecture',
    category: 'fullstack',
    categoryLabel: 'Full-Stack System',
    author: 'Commerce Desk',
    date: 'MAY 2025',
    image: 'https://images.unsplash.com/photo-1556742049-0a67e5572293?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-fast headless commerce platform featuring sub-second page transitions, dynamic inventory reservation locks, and seamless Stripe/PayPal gateway integration.',
    fullStory: 'Developed for high-volume retail during flash sales, NexusCommerce incorporates optimistic client updates, Redis distributed caching, and automated receipt generation. Scored a perfect 100/100 on Google Lighthouse Core Web Vitals.',
    tags: ['React', 'Express', 'MongoDB', 'Stripe API', 'GraphQL', 'Vite'],
    demoUrl: 'https://example.com/demo/nexus-commerce',
    repoUrl: 'https://github.com/example/nexus-commerce',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-5',
    title: 'VigilantEye: Cyber Threat Intelligence Matrix',
    category: 'webapp',
    categoryLabel: 'Security & Web App',
    author: 'Security Bureau',
    date: 'FEBRUARY 2025',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    description: 'Real-time network security visualizer monitoring IP packet anomalies, DNS spoofing vectors, and firewall intrusion logs on a 3D interactive globe.',
    fullStory: 'VigilantEye captures high-velocity network packet logs and plots geolocation threat vectors on a WebGL globe. Security analysts can filter by attack classification (DDoS, Brute Force, SQLi) and automatically generate PDF forensic dispatches.',
    tags: ['Three.js', 'D3.js', 'Python API', 'WebSockets', 'Bootstrap 5'],
    demoUrl: 'https://example.com/demo/vigilant-eye',
    repoUrl: 'https://github.com/example/vigilant-eye',
    isUserSubmitted: false,
    featured: false
  },
  {
    id: 'proj-6',
    title: 'PixelGazette: Editorial Markdown CMS & Press Publisher',
    category: 'frontend',
    categoryLabel: 'Frontend & Publishing',
    author: 'Editorial Desk',
    date: 'JANUARY 2025',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
    description: 'A distraction-free editorial content management system tailored for journalistic long-form essays, with live broadsheet layout rendering and automated typography hyphenation.',
    fullStory: 'PixelGazette empowers modern writers with vintage typography aesthetics. Includes customizable editorial templates, automatic footnote numbering, cross-referencing, and one-click GitHub Pages static site deployment.',
    tags: ['JavaScript', 'Markdown Parser', 'CSS Paged Media', 'Localforage'],
    demoUrl: 'https://example.com/demo/pixel-gazette',
    repoUrl: 'https://github.com/example/pixel-gazette',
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
        matchesCat = p.category === this.currentFilter;
      }

      // Search filter
      let matchesSearch = true;
      if (this.searchQuery.trim() !== '') {
        const q = this.searchQuery.toLowerCase();
        const inTitle = p.title.toLowerCase().includes(q);
        const inDesc = p.description.toLowerCase().includes(q);
        const inTags = p.tags.some(t => t.toLowerCase().includes(q));
        const inAuthor = (p.author || '').toLowerCase().includes(q);
        matchesSearch = inTitle || inDesc || inTags || inAuthor;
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

    // Search input
    const searchInput = document.getElementById('projectSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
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
        filterBtns.forEach(b => {
          if (b.getAttribute('data-filter') === 'all') b.classList.add('active');
          else b.classList.remove('active');
        });
        this.renderProjects();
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
    const inputs = ['projTitle', 'projCategory', 'projAuthor', 'projDesc', 'projFullStory', 'projTags', 'projDemoUrl', 'projRepoUrl'];
    inputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => this.updateLivePreview());
      }
    });
    this.updateLivePreview();
  }

  updateLivePreview() {
    const title = document.getElementById('projTitle')?.value || 'Title of Your Masterpiece Project';
    const category = document.getElementById('projCategory')?.value || 'webapp';
    const categoryName = document.getElementById('projCategory')?.selectedOptions[0]?.text || 'Web Application';
    const author = document.getElementById('projAuthor')?.value || 'Your Name / Byline';
    const desc = document.getElementById('projDesc')?.value || 'A brief editorial summary explaining the problem solved, tech architecture, and key performance accomplishments.';
    const rawTags = document.getElementById('projTags')?.value || 'HTML5, CSS3, JavaScript, Bootstrap';
    const tags = rawTags.split(',').map(t => t.trim()).filter(t => t.length > 0);

    const prevTitle = document.getElementById('previewCardTitle');
    const prevCat = document.getElementById('previewCardCategory');
    const prevAuthor = document.getElementById('previewCardAuthor');
    const prevDesc = document.getElementById('previewCardDesc');
    const prevTags = document.getElementById('previewCardTags');
    const prevImg = document.getElementById('previewCardImg');

    if (prevTitle) prevTitle.textContent = title;
    if (prevCat) prevCat.textContent = `${categoryName.toUpperCase()} • IN PRODUCTION`;
    if (prevAuthor) prevAuthor.textContent = `By ${author}`;
    if (prevDesc) prevDesc.textContent = desc;
    if (prevTags) prevTags.innerHTML = tags.map(t => `<span class="press-tag">${t}</span>`).join(' ');
    if (prevImg) {
      prevImg.src = this.currentUploadImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';
    }
  }

  handleProjectFormSubmit() {
    const title = document.getElementById('projTitle')?.value.trim();
    const category = document.getElementById('projCategory')?.value;
    const categoryLabel = document.getElementById('projCategory')?.selectedOptions[0]?.text || 'Web Application';
    const author = document.getElementById('projAuthor')?.value.trim() || 'Guest Contributor';
    const desc = document.getElementById('projDesc')?.value.trim();
    const fullStory = document.getElementById('projFullStory')?.value.trim() || desc;
    const rawTags = document.getElementById('projTags')?.value.trim() || 'Web, App';
    const demoUrl = document.getElementById('projDemoUrl')?.value.trim();
    const repoUrl = document.getElementById('projRepoUrl')?.value.trim();

    if (!title || !desc) {
      alert('Please fill in both the Project Title and Description.');
      return;
    }

    const tags = rawTags.split(',').map(t => t.trim()).filter(t => t.length > 0);
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();

    const newProject = {
      id: 'custom-' + Date.now(),
      title,
      category,
      categoryLabel,
      author,
      date: dateStr,
      image: this.currentUploadImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      description: desc,
      fullStory,
      tags,
      demoUrl: demoUrl || '',
      repoUrl: repoUrl || '',
      isUserSubmitted: true,
      featured: true
    };

    const saved = this.saveCustomProject(newProject);
    if (saved) {
      window.appSound && window.appSound.playBell();
      window.showToast && window.showToast(`📰 Extra! "${title}" published to the Showcase Gazette!`);

      // Reset form
      document.getElementById('submitProjectForm')?.reset();
      this.currentUploadImage = null;
      const fileNameEl = document.getElementById('dropzoneFileName');
      if (fileNameEl) fileNameEl.textContent = 'Drag and drop blueprint/screenshot here, or click to browse files';
      this.updateLivePreview();

      // Scroll smoothly to the project section
      const targetSec = document.getElementById('projects');
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      alert('Failed to publish project to storage. Please check browser permissions.');
    }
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
