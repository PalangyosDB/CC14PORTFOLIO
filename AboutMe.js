import React from 'react';

const AboutMe = () => {
  const info = [
    { label: 'Full Name',      value: 'Dustin B. Palangyos' },
    { label: 'Program',        value: 'BS Information Technology' },
    { label: 'Location',       value: 'Philippines' },
    { label: 'Available For',  value: 'Internships & Freelance Projects' },
    { label: 'Email',          value: 'dustin.palangyos@email.com' },
  ];

  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
      <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-2">
        Introduction
      </p>
      <h2 className="font-display text-4xl font-bold text-white mb-10">
        About Me
      </h2>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left — Bio text */}
        <div className="space-y-4 text-portfolio-muted leading-relaxed">
          <p>
            I'm a Bachelor of Science in Information Technology student based in the Philippines,
            focused on developing modern web applications and extracting meaningful insights from data.
          </p>
          <p>
            I have hands-on experience in full-stack web development, data mining, and information
            assurance. I enjoy building clean, efficient, and user-friendly solutions that solve
            real-world problems.
          </p>
          <p>
            When I'm not coding, I collaborate with my team on creative projects and continue
            expanding my knowledge in emerging technologies.
          </p>
        </div>

        {/* Right — Info list */}
        <div className="space-y-5">
          {info.map(({ label, value }) => (
            <div key={label}>
              <p className="text-portfolio-gold text-xs uppercase tracking-widest mb-1">
                {label}
              </p>
              <p className="text-portfolio-text text-sm">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
