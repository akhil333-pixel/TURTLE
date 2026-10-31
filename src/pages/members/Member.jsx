import React from 'react';
import { FaLinkedin } from 'react-icons/fa';

// ─── Member Data ───────────────────────────────────────────────
// Edit this array to add, remove, or update member cards.
const members = [
  {
    id: 1,
    name: 'Calvin Izm',
    role: 'Aspiring for',
    jobTitle: 'Full Stack Developer',
    description:
      'Passionate about building scalable web applications and solving real world problems.',
    skills: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'DSA'],
    linkedinUrl: 'https://linkedin.com/in/calvinizm',
    image: '/src/assets/Calvinizm.jpeg', // change to your image path
  },
  {
    id: 2,
    name: 'Sakura Yamazaki',
    role: 'Aspiring for',
    jobTitle: 'Frontend Developer',
    description:
      'Loves crafting pixel-perfect UIs and creating delightful user experiences.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    linkedinUrl: 'https://linkedin.com/in/sakura',
    image: '/src/assets/sakura yamazaki.jpeg',
  },
  // ➕ Add more members here ...
];

// ─── Member Card Component ─────────────────────────────────────
const MemberCard = ({ member }) => {
  const { name, role, jobTitle, description, skills, linkedinUrl, image } = member;

  return (
    <div
      className="
        relative w-[420px] h-[520px] rounded-2xl overflow-hidden
        bg-[var(--bg-primary)] border border-[var(--border-primary)]
        flex flex-col justify-end
        shadow-[0_8px_32px_rgba(0,0,0,0.5)]
        transition-transform duration-300 hover:scale-[1.02]
      "
    >
      {/* ── Background Image ─────────────────────────────────── */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* ── Dark gradient overlay (fades in from bottom) ─────── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      {/* ── Content ──────────────────────────────────────────── */}
      <div className="relative z-10 p-6 space-y-4">
        {/* Member badge */}
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
          Member
        </span>

        {/* Name */}
        <h2 className="text-4xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
          {name}
        </h2>

        {/* Role / Job Title */}
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
            {role}
          </p>
          <p className="text-lg font-medium text-[var(--text-primary)]">
            {jobTitle}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-sm">
          {description}
        </p>

        {/* Skills */}
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-2">
            Learning Now
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="
                  rounded-full border border-[var(--border-secondary)]
                  bg-[var(--card-primary)]/80 px-3 py-1 text-xs
                  text-[var(--text-secondary)] backdrop-blur-sm
                "
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* LinkedIn */}
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <FaLinkedin className="text-lg" />
          <span>View LinkedIn Profile</span>
          <span className="text-xs">&#8599;</span>
        </a>
      </div>
    </div>
  );
};

// ─── Members Page ──────────────────────────────────────────────
const Member = () => {
  return (
    <div className="w-full min-h-screen bg-[var(--bg-primary)] flex flex-col items-center py-20 gap-16">
      {/* Section heading */}
      <div className="text-center space-y-3">
        <h1 className="text-5xl font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Our Members
        </h1>
        <div className="mx-auto h-1 w-20 rounded bg-[var(--text-primary)]" />
      </div>

      {/* Cards grid */}
      <div className="flex flex-wrap justify-center gap-8 px-6">
        {members.map((m) => (
          <MemberCard key={m.id} member={m} />
        ))}
      </div>
    </div>
  );
};

export default Member;
