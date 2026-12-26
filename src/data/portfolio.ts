export interface TechItem {
  name: string;
  /** devicon key, or a full image URL. Omit for a text-only fallback. */
  icon?: string;
}

export interface Project {
  name: string;
  category: string;
  year?: string;
  text: string;
  tech: string[];
  url?: string;
  /** false hides the repository link. */
  link?: false;
  featured?: boolean;
}

export const DATA = {
  github: "ShabdVasudeva",
  email: "shabdvasudeva@gmail.com",
  /** Put the PDF at public/assets/Shabd_Vasudeva_CV.pdf */
  resume: "assets/Shabd_Vasudeva_CV.pdf",
  name: "Shabd Vasudeva",
  role: "Android & Embedded Developer",
  available: "Available for opportunities & open-source collaboration",
  tagline:
    "First-year CSE student with 5+ years of hands-on Android, system-level and reverse-engineering experience.",
  description: "Portfolio of Shabd Vasudeva: Android, embedded systems and reverse engineering.",
  footer: "Bridging high-level app design and core system functionality.",

  stats: [
    { value: "5+", label: "Years of experience" },
    { value: "21.2k+", label: "Community subscribers on @AndroidPortWorld" },
    { value: "84% / 82.8%", label: "10th / 12th grade" },
  ],

  nav: [
    ["Stack", "#stack"],
    ["Experience", "#experience"],
    ["APW Labs", "#apw-labs"],
    ["Work", "#work"],
    ["Activity", "#activity"],
    ["Contact", "#contact"],
  ] as [string, string][],

  languages: [
    { name: "Java", icon: "java" },
    { name: "Kotlin", icon: "kotlin" },
    { name: "C++", icon: "cplusplus" },
    { name: "Rust", icon: "https://cdn.simpleicons.org/rust/dea584" },
    { name: "Python", icon: "python" },
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Dart", icon: "dart" },
    { name: "Bash", icon: "bash" },
  ] as TechItem[],

  skills: [
    {
      title: "Mobile & Android",
      icon: "smartphone",
      items: [
        { name: "Android SDK", icon: "android" },
        { name: "Jetpack Compose", icon: "jetpackcompose" },
        { name: "Material Design", icon: "materialui" },
        { name: "Room, SQLite", icon: "sqlite" },
        { name: "Magisk", icon: "https://raw.githubusercontent.com/topjohnwu/Magisk/master/docs/images/logo.png" },
        { name: "KernelSU", icon: "https://kernelsu.org/logo.png" },
      ],
    },
    {
      title: "Web & Backend",
      icon: "server",
      items: [
        { name: "Node.js", icon: "nodejs" },
        { name: "React", icon: "react" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "SQL", icon: "mysql" },
      ],
    },
    {
      title: "AI & ML",
      icon: "brain",
      items: [
        { name: "Machine Learning", icon: "tensorflow" },
        { name: "Pandas, NumPy", icon: "pandas" },
        { name: "scikit-learn", icon: "scikitlearn" },
        { name: "Prompt Engineering", icon: "https://cdn.simpleicons.org/claude" },
      ],
    },
    {
      title: "Tools & Platforms",
      icon: "wrench",
      items: [
        { name: "Git & GitHub", icon: "git" },
        { name: "Ubuntu (primary)", icon: "ubuntu" },
        { name: "Android Studio", icon: "androidstudio" },
        { name: "Gradle", icon: "gradle" },
        { name: "Tauri", icon: "https://cdn.simpleicons.org/tauri" },
        { name: "Arduino", icon: "arduino" },
      ],
    },
  ] as { title: string; icon: "smartphone" | "server" | "brain" | "wrench"; items: TechItem[] }[],

  experience: [
    {
      org: "APW Labs",
      role: "Founder & Executive",
      when: "Current",
      text: "Leading an open-source engineering collective that grew out of the AndroidPortWorld porting community.",
    },
    {
      org: "Devantra Innovations",
      role: "Full Stack Developer (Intern)",
      when: "5 months",
      text: "Designed responsive full-stack applications and optimized database queries with the engineering team.",
    },
    {
      org: "Series Space",
      role: "Embedded System Engineer, registered rocketry company",
      when: "Current",
      text: "Engineering embedded systems and low-level programming that connects hardware interfaces for rocketry operations.",
    },
    {
      org: "Independent / Community",
      role: "Android Platform & Open-Source Developer",
      when: "5+ years",
      text: "Contributing to AOSP-based ROM ecosystems and open-source apps, bridging app logic and system framework behavior.",
    },
  ],

  projects: [
    {
      name: "Pyre IDE",
      category: "Desktop IDE",
      text: "A focused desktop workspace for Python development, pairing a CodeMirror editor with a Rust and Tauri backend for files, processes and Git information.",
      tech: ["Rust", "Tauri", "React", "TypeScript", "CodeMirror"],
      url: "https://github.com/APW-Labs/pyre-ide",
      featured: true,
    },
    {
      name: "Krypton",
      category: "Security",
      text: "An Android vault app protected by a master key, with optional biometric unlock.",
      tech: ["Android", "Kotlin", "Java"],
      url: "https://github.com/APW-Labs/krypton",
    },
    {
      name: "ekm-ai",
      category: "AI & Android",
      year: "2024",
      text: "A versatile chatbot application providing access to multiple AI models without authentication.",
      tech: ["Kotlin", "Jetpack Compose"],
    },
    {
      name: "OEM Reverse Engineering",
      category: "Systems",
      text: "Ported proprietary OEM apps across devices with systemless Magisk and KernelSU modules for the AndroidPortWorld community.",
      tech: ["Magisk", "KernelSU"],
      link: false,
    },
    {
      name: "My Vault",
      category: "Security",
      text: "A secure data vault built on object-oriented principles, with local storage for reliable persistence.",
      tech: ["Java"],
    },
    {
      name: "RepoRover",
      category: "Developer tools",
      text: "A GUI that simplifies Git version control through visual interactions.",
      tech: ["TypeScript"],
    },
  ] as Project[],

  socials: [
    { group: "Follow", name: "LinkedIn", url: "https://www.linkedin.com/in/shabd-vasudeva-b09628398" },
    { group: "Follow", name: "Instagram", url: "https://www.instagram.com/v_shabd_developer" },
    { group: "Follow", name: "Telegram", url: "https://t.me/AppsPorter" },
    { group: "Code", name: "GitHub", url: "https://github.com/ShabdVasudeva" },
    { group: "Code", name: "GitRanks", url: "https://gitranks.com/profile/ShabdVasudeva" },
    { group: "Code", name: "APW Labs", url: "https://github.com/APW-Labs" },
  ],
};
