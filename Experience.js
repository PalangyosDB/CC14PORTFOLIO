import React from 'react';

const experienceData = [
  {
    year:    '2024 — 2025',
    title:   'CareCoin — Mobile Donation App',
    role:    'Team Pinuneg · BSIT Capstone Project (CIT3)',
    desc:    'Co-developed a mobile donation platform concept for Philippine orphanages. Led UI/UX design, built a high-fidelity interactive HTML prototype, and created the full pitch deck presentation.',
  },
  {
    year:    '2024',
    title:   'Web Development Projects',
    role:    'Academic Coursework · HTML, CSS, JavaScript',
    desc:    'Built structured HTML/CSS/JS applications following best practices for file separation, external scripts, event handling with React Hooks, and responsive design.',
  },
  {
    year:    '2024',
    title:   'Data Mining Tools Research',
    role:    'Academic Coursework · Python, R',
    desc:    'Conducted a comparative analysis of Python vs. R for data mining, exploring preprocessing techniques, modeling libraries, and data visualization capabilities.',
  },
  {
    year:    '2024',
    title:   'Cybersecurity Case Study — WannaCry',
    role:    'Information Assurance · Academic Report',
    desc:    'Researched and documented the WannaCry ransomware attack, covering technical mechanisms, Philippine legal implications (RA 10173, RA 10175), and mitigation strategies.',
  },
];

const ExperienceCard = ({ year, title, role, desc }) => (
  <div className="bg-portfolio-surface border border-portfolio-border border-l-2 border-l-portfolio-gold pl-6 pr-6 py-5 rounded-sm hover:border-l-yellow-300 transition-colors">
    <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-1">{year}</p>
    <h3 className="text-white font-medium text-base mb-1">{title}</h3>
    <p className="text-portfolio-muted text-sm mb-2">{role}</p>
    <p className="text-portfolio-muted text-sm leading-relaxed">{desc}</p>
  </div>
);

const Experience = () => (
  <section id="experience" className="py-20 px-6 max-w-5xl mx-auto">
    <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-2">
      Work &amp; Projects
    </p>
    <h2 className="font-display text-4xl font-bold text-white mb-10">
      Experience
    </h2>

    <div className="space-y-4">
      {experienceData.map((item) => (
        <ExperienceCard key={item.title} {...item} />
      ))}
    </div>
  </section>
);

export default Experience;
