import React from 'react';

const educationData = [
  {
    year:   '2022 — Present',
    degree: 'BS Information Technology',
    school: 'University of the Cordilleras · Baguio City, Philippines',
    desc:   'Pursuing a degree with coursework in Data Mining, Web Development, Information Assurance, Database Management, and Software Engineering.',
  },
  {
    year:   '2020 — 2022',
    degree: 'Senior High School — ICT Track',
    school: 'Your Senior High School · Philippines',
    desc:   'Completed the Technical-Vocational-Livelihood strand with a focus on Information and Communications Technology.',
  },
];

const EducationCard = ({ year, degree, school, desc }) => (
  <div className="bg-portfolio-surface border border-portfolio-border border-l-2 border-l-portfolio-gold pl-6 pr-6 py-5 rounded-sm hover:border-l-yellow-300 transition-colors">
    <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-1">{year}</p>
    <h3 className="text-white font-medium text-base mb-1">{degree}</h3>
    <p className="text-portfolio-muted text-sm mb-2">{school}</p>
    <p className="text-portfolio-muted text-sm leading-relaxed">{desc}</p>
  </div>
);

const Education = () => (
  <section id="education" className="py-20 px-6 max-w-5xl mx-auto">
    <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-2">
      Academic Background
    </p>
    <h2 className="font-display text-4xl font-bold text-white mb-10">
      Education
    </h2>

    <div className="space-y-4">
      {educationData.map((item) => (
        <EducationCard key={item.degree} {...item} />
      ))}
    </div>
  </section>
);

export default Education;
