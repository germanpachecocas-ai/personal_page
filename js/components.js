const el = (tag, attrs = {}, ...children) => {
  const elem = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k.startsWith('on')) elem.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'className') elem.className = v;
    else elem.setAttribute(k, v);
  });
  children.flat().forEach(c => {
    if (typeof c === 'string') elem.appendChild(document.createTextNode(c));
    else if (c instanceof Node) elem.appendChild(c);
  });
  return elem;
};

const container = (...children) => el('div', { className: 'page' }, ...children);

/* ---------- Home / About ---------- */
const HomePage = () => container(
  el('section', { className: 'hero' },
    el('div', { className: 'avatar' },
      el('img', { src: 'assets/profile.jpg', alt: 'Germán Pacheco Castillo' })
    ),
    el('h1', {}, 'Germán Pacheco Castillo'),
    el('p', { className: 'title' }, 'Senior Data Analyst | Computer Engineer | Business Intelligence'),
    el('p', { className: 'tagline' },
      'Data analyst with experience in consulting, business intelligence, ETL development, and data automation across multinational environments. Passionate about turning complex data into actionable insights.'
    ),
    el('div', { className: 'cta-buttons' },
      el('a', { className: 'btn btn-primary', href: '#/contacto' }, '📬', ' Contact Me'),
      el('a', { className: 'btn btn-outline', href: 'assets/German_Pacheco_CV_2026.pdf', download: 'German_Pacheco_CV_2026.pdf' }, '📄', ' Download CV'),
      el('a', { className: 'btn btn-outline', href: 'https://github.com/germanpachecocas-ai', target: '_blank', rel: 'noopener' }, '💻', ' GitHub'),
      el('a', { className: 'btn btn-outline', href: '#/experiencia' }, '📋', ' View Experience'),
    )
  ),
  el('section', {},
    el('h2', { className: 'section-title' }, 'About Me'),
    el('p', { className: 'section-subtitle' }, 'Learn more about my professional journey'),
    el('div', { className: 'card' },
      el('p', {},
        'Senior Data Analyst with experience in consulting, business intelligence, ETL development, and data automation across multinational environments. ',
        'Skilled in Python, Alteryx, VBA, SQL, and Power BI. ',
        "Currently pursuing a Master's degree in Information Technologies and Artificial Intelligence and expanding expertise through international programs in Digital Twins and Industry 4.0 technologies."
      )
    )
  )
);

/* ---------- Experience ---------- */
const ExperiencePage = () => container(
    el('h2', { className: 'section-title' }, 'Professional Experience'),
    el('p', { className: 'section-subtitle' }, 'My career in the world of data analysis'),

  el('div', { className: 'card' },
    el('div', { className: 'card-header' },
      el('div', {},
        el('h3', {}, 'Senior Data Analyst'),
        el('p', { className: 'subtitle' }, 'KPMG KTSA - KPMG Technology Services Americas'),
      ),
      el('span', { className: 'date' }, 'Nov 2025 - Present'),
    ),
    el('ul', {},
      el('li', {}, 'Lead data ingestion and transformation processes for client datasets using Alteryx, Python, and VBA.'),
      el('li', {}, 'Develop and maintain ETL workflows supporting client engagements.'),
      el('li', {}, 'Automate data preparation and validation tasks, improving efficiency and data quality.'),
      el('li', {}, 'Collaborate with cross-functional teams to deliver scalable analytical solutions.'),
    )
  ),

  el('div', { className: 'card' },
    el('div', { className: 'card-header' },
      el('div', {},
        el('h3', {}, 'Corporate Tax Data Analyst - Specialized Tax Services'),
        el('p', { className: 'subtitle' }, 'PwC Mexico'),
      ),
      el('span', { className: 'date' }, 'Jan 2024 - Nov 2025'),
    ),
    el('ul', {},
      el('li', {}, 'Performed ETL procedures using Alteryx and advanced Excel.'),
      el('li', {}, 'Developed interactive Power BI dashboards for data-driven decision making.'),
      el('li', {}, 'Provided consulting and maintenance for VBA automation solutions.'),
      el('li', {}, 'Designed data modeling strategies for retail clients.'),
    )
  ),

  el('div', { className: 'card' },
    el('div', { className: 'card-header' },
      el('div', {},
        el('h3', {}, 'Data Analyst Intern'),
        el('p', { className: 'subtitle' }, 'Emerson'),
      ),
      el('span', { className: 'date' }, 'Apr 2023 - Sep 2023'),
    ),
    el('ul', {},
      el('li', {}, 'Conducted data analysis and created BI reports.'),
      el('li', {}, 'Assisted in KPI monitoring and dashboard development.'),
    )
  )
);

/* ---------- Education ---------- */
const EducationPage = () => container(
    el('h2', { className: 'section-title' }, 'Education'),
    el('p', { className: 'section-subtitle' }, 'My academic background'),

  el('div', { className: 'card' },
    el('div', { className: 'card-header' },
      el('div', {},
        el('h3', {}, 'Master\'s Degree in Information Technologies and Artificial Intelligence'),
        el('p', { className: 'subtitle' }, 'Universidad Anáhuac'),
      ),
      el('span', { className: 'date' }, 'Sep 2025 - Mar 2028'),
    ),
    el('p', {}, 'Computer/Information Technology Administration and Management')
  ),

  el('div', { className: 'card' },
    el('div', { className: 'card-header' },
      el('div', {},
        el('h3', {}, 'B.S. Computer Engineering'),
        el('p', { className: 'subtitle' }, 'UAM Universidad Autónoma Metropolitana'),
      ),
      el('span', { className: 'date' }, '2018 - 2022'),
    ),
    el('p', {}, 'Comprehensive training in computer science with a focus on software development and data analysis.')
  ),

  el('h3', { className: 'section-title', style: 'font-size:1.4rem;margin-top:48px' }, 'International Experience'),
  el('p', { className: 'section-subtitle' }, 'Academic programs abroad'),

  el('div', { className: 'card' },
    el('div', { className: 'card-header' },
      el('div', {},
        el('h3', {}, 'Digital Twins Specialized Program'),
        el('p', { className: 'subtitle' }, 'University of Dayton, Ohio, USA'),
      ),
      el('span', { className: 'date' }, 'Jul 2026'),
    ),
    el('ul', {},
      el('li', {}, 'Participated in an international academic program focused on Digital Twins technologies and industrial applications.'),
      el('li', {}, 'Explored digital transformation, simulation, and intelligent systems concepts.'),
      el('li', {}, 'Collaborated with international faculty and participants on innovation projects.'),
    )
  )
);

/* ---------- Skills ---------- */
const SkillsPage = () => container(
  el('h2', { className: 'section-title' }, 'Skills'),
  el('p', { className: 'section-subtitle' }, 'Key competencies and certifications'),

  el('h3', { style: 'margin-bottom:16px;font-size:1.1rem' }, '💡 Key Skills'),
  el('div', { className: 'skills-grid' },
    ...['Information Technology', 'Artificial Intelligence (AI)', 'Database Management System (DBMS)',
        'Data Visualization', 'Data Analysis', 'Python', 'SQL', 'Alteryx',
        'Microsoft Power Platform', 'Tax Technology'].map(s =>
      el('div', { className: 'skill-tag' }, s)
    )
  ),

  el('h3', { style: 'margin:36px 0 16px;font-size:1.1rem' }, '📜 Certifications'),
  el('div', { className: 'cert-grid' },
    el('div', { className: 'cert-card' },
      el('h4', {}, 'PCEP – Certified Entry-Level Python Programmer'),
      el('p', { className: 'cert-org' }, 'OpenEDG Python Institute'),
      el('p', { className: 'cert-date' }, 'Jul 2026 - Jul 2036'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Python Essentials 1'),
      el('p', { className: 'cert-org' }, 'Cisco'),
      el('p', { className: 'cert-date' }, 'Jun 2026 - Jun 2030'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Alteryx Designer Core Certification'),
      el('p', { className: 'cert-org' }, 'Alteryx'),
      el('p', { className: 'cert-date' }, 'Apr 2026 - Apr 2028'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Python Intermediate'),
      el('p', { className: 'cert-org' }, 'Sololearn'),
      el('p', { className: 'cert-date' }, 'Sep 2025'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'SQL Intermediate'),
      el('p', { className: 'cert-org' }, 'Sololearn'),
      el('p', { className: 'cert-date' }, 'Sep 2025'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Introduction to Programming Using Java'),
      el('p', { className: 'cert-org' }, 'Sololearn'),
      el('p', { className: 'cert-date' }, 'Aug 2025'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Alteryx Designer Advanced Certification'),
      el('p', { className: 'cert-org' }, 'Alteryx'),
      el('p', { className: 'cert-date' }, 'Feb 2025 - Feb 2027'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Alteryx Designer Cloud Core'),
      el('p', { className: 'cert-org' }, 'Alteryx'),
      el('p', { className: 'cert-date' }, 'May 2025 - May 2027'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Alteryx Foundational Micro-Credential'),
      el('p', { className: 'cert-org' }, 'Alteryx'),
      el('p', { className: 'cert-date' }, 'Jan 2025 - Jan 2027'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Microsoft Certified: Power Platform Fundamentals'),
      el('p', { className: 'cert-org' }, 'Microsoft'),
      el('p', { className: 'cert-date' }, 'Apr 2024'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'EF SET English Certificate 65/100 (C1 Advanced)'),
      el('p', { className: 'cert-org' }, 'EF'),
      el('p', { className: 'cert-date' }, 'Mar 2024'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Digital Acumen'),
      el('p', { className: 'cert-org' }, 'PwC'),
      el('p', { className: 'cert-date' }, 'Apr 2024'),
    ),
    el('div', { className: 'cert-card' },
      el('h4', {}, 'Samsung Innovation Campus - Internet de las Cosas (IoT)'),
      el('p', { className: 'cert-org' }, 'Samsung Electronics Mexico'),
      el('p', { className: 'cert-date' }, 'Apr 2022 - Apr 2024'),
    ),
  )
);

/* ---------- Contact ---------- */
const ContactPage = () => container(
  el('h2', { className: 'section-title' }, 'Contact'),
  el('p', { className: 'section-subtitle' }, "Let's get in touch"),

  el('div', { className: 'contact-grid' },
    el('div', { className: 'contact-info' },
      el('div', { className: 'contact-item' },
        el('div', { className: 'contact-icon' }, '📧'),
        el('div', {},
          el('h4', {}, 'Email'),
          el('a', { href: 'mailto:germanpachecocas@gmail.com' }, 'germanpachecocas@gmail.com'),
        ),
      ),
      el('div', { className: 'contact-item' },
        el('div', { className: 'contact-icon' }, '📱'),
        el('div', {},
          el('h4', {}, 'Phone'),
          el('span', {}, '771 216 2893'),
        ),
      ),
      el('div', { className: 'contact-item' },
        el('div', { className: 'contact-icon' }, '💼'),
        el('div', {},
          el('h4', {}, 'LinkedIn'),
          el('a', { href: 'https://www.linkedin.com/in/germanpachcast', target: '_blank', rel: 'noopener' },
            '/in/germanpachcast'),
        ),
      ),
    ),
    el('div', { className: 'linkedin-card' },
      el('div', { className: 'li-icon' }, '🔗'),
      el('h3', {}, 'Connect with me on LinkedIn'),
      el('p', {}, 'Follow my professional journey and discover more about my experience in data analysis.'),
      el('a', { className: 'btn btn-primary', href: 'https://www.linkedin.com/in/germanpachcast', target: '_blank', rel: 'noopener' },
        'Visit LinkedIn'),
    ),
  ),

  el('div', { className: 'qr-section' },
    el('h3', { style: 'margin-bottom:12px;font-size:1.1rem' }, '📱 Scan to visit my portfolio'),
    el('img', {
      className: 'qr-code',
      src: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://germanpachecocas-ai.github.io/personal_page/&color=2563eb',
      alt: 'QR Code to visit portfolio',
      width: '200',
      height: '200',
    }),
  )
);

/* ---------- 404 ---------- */
const NotFoundPage = () => container(
  el('div', { style: 'text-align:center;padding:80px 0' },
    el('h1', { style: 'font-size:4rem;color:var(--primary);margin-bottom:12px' }, '404'),
    el('p', { style: 'font-size:1.1rem;color:var(--text-secondary);margin-bottom:24px' }, 'Page not found'),
    el('a', { className: 'btn btn-primary', href: '#/' }, 'Back to home'),
  )
);
