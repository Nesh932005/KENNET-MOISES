import React, { useState, useEffect } from 'react';

// Section Title Component
const SectionTitle = ({ title, subtitle, rainbow = true }) => (
  <div className="text-center mb-16">
    <h3 className={`text-4xl font-bold mb-4 ${rainbow ? 'text-rainbow italic' : 'text-white'}`}>
      {title}
    </h3>
    <div className="w-24 bg-gradient mx-auto mb-4" style={{ height: '4px', borderRadius: '2px' }} />
    <p className="text-muted max-w-2xl mx-auto text-base">
      {subtitle}
    </p>
  </div>
);

// Navigation Bar
const Navbar = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container flex justify-between items-center px-6">
        <a href="#home" className="text-xl font-black tracking-tighter text-rainbow">
          KM.DEV
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-8 text-base">
            <a href="#skills" className="font-bold text-rainbow hover:scale-110 transition-transform">Skills</a>
            <a href="#experience" className="font-bold text-rainbow hover:scale-110 transition-transform">Experience</a>
            <a href="#projects" className="font-bold text-rainbow hover:scale-110 transition-transform">Projects</a>
            <a href="#awards" className="font-bold text-rainbow hover:scale-110 transition-transform">Awards</a>
            <a href="#contact" className="font-bold text-rainbow hover:scale-110 transition-transform">Contact</a>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full glass hover:bg-white/10 transition-colors flex items-center justify-center"
            style={{ width: '40px', height: '40px', cursor: 'pointer' }}
            title="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass backdrop-blur-xl animate-fade-in border-b border-white/5 py-8 px-6 flex flex-col gap-6 text-center">
          <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-black text-rainbow italic">Skills</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-black text-rainbow italic">Experience</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-black text-rainbow italic">Projects</a>
          <a href="#awards" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-black text-rainbow italic">Awards</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-black text-rainbow italic">Contact</a>
          <button
            onClick={toggleTheme}
            className="mx-auto p-4 glass rounded-full text-lg font-bold"
          >
            {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      )}
    </nav>
  );
};

// Hero Section
const Hero = () => {
  const firstName = "Kenneth";
  const lastName = "Moises";

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero-bg-3OQZnShE.png"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent, var(--bg) 80%, var(--bg) 100%)' }} />
      </div>

      <div className="container relative z-10 text-center animate-fade-in px-6">
        <div className="mb-12 inline-block p-1.5 rounded-full bg-gradient-to-tr from-sky-400/40 via-white/20 to-blue-600/40 shadow-2xl" style={{ border: '2px solid rgba(56, 189, 248, 0.4)' }}>
          <img
            src="/assets/avatar-BZqQoqUj.png"
            alt="Kenneth Moises"
            className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-4 border-bg/50"
          />
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-black mb-6 leading-tight tracking-tighter cursor-default select-none text-white">
            <span className="inline-block mr-3 md:mr-5">
              {firstName.split('').map((char, index) => (
                <span
                  key={index}
                  className="spawn-letter"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
            <span className="inline-block text-white italic" style={{ textShadow: '0 0 25px rgba(56, 189, 248, 0.6)' }}>
              {lastName.split('').map((char, index) => (
                <span
                  key={index}
                  className="spawn-letter"
                  style={{ animationDelay: `${(firstName.length + index) * 0.08}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </h2>
          <p className="text-xl md:text-3xl text-white font-black mb-12 uppercase tracking-widest text-blue-gradient italic">
            Full-Stack Developer & UI Enthusiast
          </p>
          <div className="flex justify-center max-w-sm mx-auto">
            <a
              href="#contact"
              className="w-full px-10 py-5 cta-button rounded-2xl font-black text-lg shadow-xl hover:scale-105 active:scale-95 transition-all uppercase tracking-wider text-center"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Skills / Expertise Section
const Skills = () => {
  const categories = [
    {
      name: 'Frontend',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Three.js', 'Redux', 'JavaScript']
    },
    {
      name: 'Backend',
      skills: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'Redis', 'Express', 'Django']
    },
    {
      name: 'Tools',
      skills: ['Docker', 'AWS', 'Git', 'Figma', 'CI/CD', 'Linux', 'Vite']
    }
  ];

  return (
    <section id="skills" className="container">
      <SectionTitle
        title="Expertise"
        subtitle="A blend of creative design and solid engineering."
        rainbow={true}
      />
      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat, i) => (
          <div key={i} className="glass p-8 glass-card">
            <h4 className="text-2xl font-black mb-6 text-rainbow uppercase tracking-wider italic">
              {cat.name}
            </h4>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill) => (
                <button
                  key={skill}
                  className="px-5 py-2 rounded-xl text-sm font-black font-mono skill-tag transition-all active:scale-95 cursor-default"
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Experience / Professional Journey Section
const Experience = () => {
  const experiences = [
    {
      year: '2022 - 2026',
      company: 'TechNova',
      role: 'Developer',
      desc: 'Leading frontend architecture developers.'
    },
    {
      year: '2020 - 2022',
      company: 'DigitalWave',
      role: 'Full Stack Dev',
      desc: 'Built scalable APIs and high-performance React applications.'
    },
    {
      year: '2018 - 2020',
      company: 'CreativeFlow',
      role: 'UI Engineer',
      desc: 'Focused on pixel-perfect implementations and design systems.'
    }
  ];

  return (
    <section id="experience" className="container">
      <SectionTitle
        title="Professional Journey"
        subtitle="A timeline of growth and technical contributions."
        rainbow={true}
      />
      <div className="max-w-4xl mx-auto space-y-8">
        {experiences.map((exp, i) => (
          <div key={i} className="glass p-8 flex flex-col md:flex-row gap-8 glass-card">
            <div className="md:w-1/4">
              <span className="text-rainbow font-black block">{exp.year}</span>
              <h5 className="text-xl font-black mt-2 text-rainbow italic">{exp.company}</h5>
            </div>
            <div className="md:w-3/4">
              <h6 className="text-lg font-semibold text-primary mb-2">{exp.role}</h6>
              <p className="text-muted">{exp.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Featured Projects Section
const Projects = () => {
  const projects = [
    {
      title: 'Portfolio Final',
      desc: 'A comprehensive, multi-stack portfolio project integrating HTML, CSS, and Python logic.',
      tags: ['HTML', 'CSS', 'Python'],
      link: 'https://github.com/Nesh932005/Portfolio-Final'
    },
    {
      title: 'Kenneth Activities',
      desc: 'A collection of JavaScript-based programming activities and logic challenges.',
      tags: ['JavaScript', 'Algorithms'],
      link: 'https://github.com/Nesh932005/Moises-Kenneth-Activities'
    },
    {
      title: 'Personal Portfolio',
      desc: 'A foundational web structure focused on semantic HTML and clean presentation.',
      tags: ['HTML', 'Web Design'],
      link: 'https://github.com/Nesh932005/Portfolio-'
    },
    {
      title: 'Personal Profile',
      desc: 'Personalized GitHub landing page and developer configuration showcase.',
      tags: ['Markdown', 'Git'],
      link: 'https://github.com/Nesh932005/Nesh932005'
    }
  ];

  return (
    <section id="projects" className="container">
      <SectionTitle
        title="Featured Projects"
        subtitle="Selected works that showcase my technical depth and creativity."
        rainbow={true}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {projects.map((proj, i) => (
          <a
            key={i}
            href={proj.link}
            target="_blank"
            rel="noopener noreferrer"
            className="glass overflow-hidden glass-card group block no-underline"
          >
            <div className="h-24 bg-white/5 flex items-center justify-center border-b border-white/5 relative">
              <div className="absolute bottom-4 right-4 text-xs font-mono text-muted group-hover:text-rainbow transition-colors">
                view repo ↗
              </div>
            </div>
            <div className="p-8">
              <h4 className="text-2xl font-black mb-3 text-rainbow italic">
                {proj.title}
              </h4>
              <p className="text-muted mb-6 text-sm leading-relaxed">
                {proj.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-bold font-mono text-primary px-3 py-1 bg-white/5 rounded border border-white/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

// Certificates & Awards Section
const Awards = ({ onCertClick }) => {
  const certs = [
    {
      title: 'Operating Systems Basics',
      issuer: 'Cisco Networking Academy',
      date: '14 Jan 2026',
      icon: '🖥️',
      image: '/assets/cert-cisco-DcFstIl9.jpg',
      verifyLink: 'https://www.netacad.com/verify'
    },
    {
      title: 'Introduction to Kali Linux',
      issuer: 'Simplilearn Skillup',
      date: '22 Jan 2026',
      icon: '🛡️',
      image: '/assets/cert-kali-CzjvcHj5.jpg',
      verifyLink: 'https://www.simplilearn.com/verify'
    }
  ];

  return (
    <section id="awards" className="container">
      <SectionTitle
        title="Certificates & Skills"
        subtitle="Official recognitions and validated technical proficiency."
        rainbow={true}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {certs.map((cert, i) => (
          <div
            key={i}
            className="glass overflow-hidden glass-card group cursor-pointer"
            onClick={() => onCertClick(cert)}
          >
            <div className="relative h-48 bg-white/5 overflow-hidden">
              {cert.image ? (
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-5xl">
                  {cert.icon}
                </div>
              )}
            </div>
            <div className="p-6 text-center">
              <h4 className="text-xl font-black mb-1 text-rainbow italic">
                {cert.title}
              </h4>
              <p className="text-primary font-semibold text-xs mb-3">
                {cert.issuer}
              </p>
              <span className="text-muted text-xs font-mono tracking-widest block mb-4">
                {cert.date}
              </span>
              <div className="pt-4 border-t border-white/5">
                <span className="text-xs font-medium text-primary hover:text-white transition-colors">
                  view certificate →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  const [formData, setFormData] = useState({ email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/mzdyknnp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send');
      }
    } catch (err) {
      console.error('Error sending message:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="container text-center">
      <h3 className="text-4xl font-black mb-6 text-rainbow italic">
        Let's Build Something Epic
      </h3>
      <p className="text-white font-medium mb-10 text-lg opacity-90">
        Currently open for new opportunities and collaborations.
      </p>

      {status === 'success' ? (
        <div className="animate-fade-in p-8 glass bg-green-500/10 border-green-500/20 max-w-md mx-auto">
          <h4 className="text-2xl font-bold mb-2">Message Sent! 🚀</h4>
          <p className="text-muted">Thanks for reaching out, Kenneth will get back to you soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col gap-4">
          <input
            type="email"
            required
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-4 glass border-none focus:ring-2 focus:ring-primary outline-none transition-all text-white placeholder:text-white/40"
            style={{ background: 'var(--surface)', borderRadius: '12px' }}
          />
          <textarea
            required
            placeholder="Your Message"
            rows="4"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full p-4 glass border-none focus:ring-2 focus:ring-primary outline-none transition-all text-white placeholder:text-white/40"
            style={{ background: 'var(--surface)', borderRadius: '12px', resize: 'none' }}
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className={`w-full py-4 bg-gradient rounded-xl font-bold transition-transform hover:scale-[1.02] active:scale-95 ${status === 'sending' ? 'opacity-50 cursor-not-allowed' : ''
              }`}
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          {status === 'error' && (
            <p className="text-red-500 mt-2">Something went wrong. Please try again.</p>
          )}
        </form>
      )}
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-black/20">
      <div className="container px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-left">
          {/* Col 1 */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 glass rounded-lg flex items-center justify-center font-black text-xs text-rainbow">
                KM
              </div>
              <span className="text-xl font-black tracking-tighter">Kenneth Moises</span>
            </div>
            <p className="text-muted leading-relaxed opacity-70 max-w-xs text-sm">
              Full stack developer building beautiful digital experiences with modern technologies.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h5 className="text-white font-black uppercase tracking-widest text-xs mb-8">Navigation</h5>
            <div className="flex flex-col gap-4 text-sm">
              <a href="#home" className="text-muted hover:text-white transition-colors">Home</a>
              <a href="#skills" className="text-muted hover:text-white transition-colors">Skills</a>
              <a href="#experience" className="text-muted hover:text-white transition-colors">Experience</a>
              <a href="#projects" className="text-muted hover:text-white transition-colors">Projects</a>
              <a href="#awards" className="text-muted hover:text-white transition-colors">Awards</a>
              <a href="#contact" className="text-muted hover:text-white transition-colors">Contact</a>
            </div>
          </div>

          {/* Col 3 */}
          <div className="col-span-1 md:col-span-2">
            <h5 className="text-white font-black uppercase tracking-widest text-xs mb-8">Connect</h5>
            <div className="flex gap-4">
              <a
                href="https://github.com/Nesh932005"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:text-rainbow transition-all hover:scale-110 group"
                title="GitHub"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="mailto:moisesnesh@gmail.com"
                className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:text-rainbow transition-all hover:scale-110 group"
                title="Email: moisesnesh@gmail.com"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-muted text-sm flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
          <p>© {new Date().getFullYear()} Kenneth Moises. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="App">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Awards onCertClick={setActiveCert} />
      <Contact />
      <Footer />

      {/* Certificate Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative glass max-w-lg w-full overflow-hidden border border-white/20"
            onClick={(e) => e.stopPropagation()}
            style={{ borderRadius: '24px' }}
          >
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors text-white"
              onClick={() => setActiveCert(null)}
            >
              ✕
            </button>
            <div className="p-4 bg-white/5">
              {activeCert.image ? (
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
              ) : (
                <div className="h-64 flex items-center justify-center text-7xl">
                  {activeCert.icon}
                </div>
              )}
            </div>
            <div className="p-8 text-center">
              <h3 className="text-3xl font-bold mb-2 text-rainbow italic">
                {activeCert.title}
              </h3>
              <p className="text-muted mb-8 text-lg">
                {activeCert.issuer} • {activeCert.date}
              </p>
              <a
                href={activeCert.verifyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 bg-gradient rounded-xl font-bold hover:scale-105 transition-transform"
              >
                Verify Credential ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
