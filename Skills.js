import React, { useState } from 'react';

const skillGroups = [
  {
    category: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React JS', 'Tailwind CSS'],
  },
  {
    category: 'Data & Analytics',
    skills: ['Python', 'R', 'Data Mining', 'Data Preprocessing', 'Visualization'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Cisco Packet Tracer'],
  },
  {
    category: 'Security & Other',
    skills: ['Information Assurance', 'Cryptography', 'UI/UX Design', 'Technical Writing'],
  },
];

const SkillTag = ({ name }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-block px-3 py-1 text-xs rounded-sm border transition-all duration-200 cursor-default ${
        hovered
          ? 'border-portfolio-gold text-portfolio-text'
          : 'border-portfolio-border text-portfolio-muted bg-portfolio-dark'
      }`}
    >
      {name}
    </span>
  );
};

const Skills = () => (
  <section id="skills" className="py-20 px-6 max-w-5xl mx-auto">
    <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-2">
      Technical Proficiency
    </p>
    <h2 className="font-display text-4xl font-bold text-white mb-10">
      Skills
    </h2>

    <div className="grid sm:grid-cols-2 gap-5">
      {skillGroups.map(({ category, skills }) => (
        <div
          key={category}
          className="bg-portfolio-surface border border-portfolio-border p-6 rounded-sm"
        >
          <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-4">
            {category}
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <SkillTag key={skill} name={skill} />
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
