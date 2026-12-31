export const me = {
  name: 'Pranav Jha',
  role: 'Software Engineer · AI Systems, Web & Mobile',
  location: 'Kathmandu, Nepal',
  email: 'pranavjha3999@gmail.com',
  phone: '+977 9845663999',
  links: [
    { label: 'GitHub', href: 'https://github.com/pranavo72bex' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/pranav-jha-0a25011b6' },
    { label: 'Medium', href: 'https://medium.com/@pranav072bex' },
  ],
  bio: 'Software engineer with 7+ years of experience delivering production software and AI systems. I specialise in diagnosing difficult problems at their root and building solutions that hold up in production.',
};
export const stats = [
  ['7+', 'years building software'],
  ['6+', 'production products shipped'],
  ['11', 'merged open-source PRs'],
  ['43', 'public repositories'],
];
export const jobs = [
  { title: 'Software Engineer', org: 'wesionaryTEAM', when: 'Jan 2022 – present',
    points: ['Moved from mobile feature work to owning core AI systems on the company\'s flagship data-analysis product.',
      'Led the LLM integration layer across multiple OpenAI GPT generations with zero regressions.',
      'Built an automated evaluation framework combining LLM-based semantic scoring with DA-Code benchmark tasks.',
      'Review teammates\' pull requests. Won 1st place in the company-wide hackathon.'] },
  { title: 'Flutter Developer', org: 'Manuels AV & Broadcast, Australia', when: 'Jan – Jul 2021',
    points: ['Shipped 3 Android apps (radio streaming, barcode scanning, productivity) from design to Google Play.',
      'Built responsive UIs with camera barcode scanning and background audio streaming.'] },
  { title: 'Flutter Developer', org: 'Freelance', when: 'Late 2019 – 2022',
    points: ['Solo developer for government, agriculture, e-commerce and social-commerce clients, owning requirements through release.',
      'Launched a shopping and short-video social-commerce platform.'] },
];
export const skills: Record<string, string> = {
  Languages: 'Dart, Kotlin, Python, TypeScript, JavaScript, Go, C/C++',
  'AI & LLM systems': 'LLM application architecture, OpenAI API, evaluation frameworks & semantic scoring, benchmark integration (DA-Code), prompt engineering, AI-assisted development',
  Practices: 'Clean architecture, SOLID, MVVM, Git, code review, unit / widget / golden testing, CI/CD, Agile / Scrum, App Store & Google Play release, i18n & L10n, mobile security, secure authentication, remote collaboration',
  Frameworks: 'Flutter (Android, iOS), Android SDK, REST APIs, WebRTC (Twilio Video), Next.js, NestJS, Node.js, Riverpod, Bloc, Chart.js, pandas',
  Infrastructure: 'PostgreSQL, MySQL, MongoDB, Firebase, Docker, GitHub Actions, Jira, Linux',
  'Spoken languages': 'English, Nepali, Hindi',
};
export const oss = [
  'Two merged fixes to the Flutter framework (Material TimePicker).',
  'Nine pull requests to Canonical\'s Ubuntu Desktop Installer, including its flutter_lints 2.0 migration.',
  'Accepted fixes to flutter_dotenv, readmore and VideoCompress; maintainer of 22 public repositories.',
  'Author of 10+ technical articles on software engineering, Linux and AI.',
];
export const services = [
  ['Product engineering', 'End-to-end delivery across web, mobile and desktop, supported by automated testing and CI/CD.'],
  ['AI systems', 'LLM features built on measurable quality: evaluation pipelines, prompt optimisation and controlled model upgrades.'],
  ['Technical problem solving', 'Diagnosis of real-time, native and integration defects, down to third-party source code where required.'],
];
export const notes = [
  ['Current role', 'Software Engineer at wesionaryTEAM (2022 – present), responsible for the LLM integration and evaluation layer of an enterprise data-analysis product.'],
  ['Recognition', 'First place, company-wide hackathon. Author of 10+ technical articles on software engineering and AI.'],
  ['Education', 'BE in Electronics and Communication Engineering, Institute of Engineering, Dharan (2015 – 2019).'],
];
export const fixes = [
  { problem: 'Audio failures in live video consultations',
    note: 'Patients lost audio mid-call over Bluetooth, and the application code showed no cause.',
    fix: 'Traced the defect into the native video plugin and corrected audio routing and renderer lifecycle in a maintained fork.',
    result: 'Released on the App Store and Google Play' },
  { problem: 'Inconsistent AI output across model upgrades',
    note: 'Enterprise clients required exact figures; plausible answers were not acceptable.',
    fix: 'Replaced manual spot-checks with an automated evaluation pipeline combining LLM-based semantic scoring and DA-Code benchmark tasks.',
    result: 'No regressions across successive GPT generations' },
  { problem: 'Unreliable large downloads on unstable networks',
    note: 'A single dropped connection forced multi-gigabyte files to restart from zero.',
    fix: 'Designed a cross-platform download engine that splits files across parallel connections and resumes precisely from the point of failure.',
    result: 'Open source, 35 stars on GitHub', href: 'https://github.com/pranavo72bex/Easy-Download-Manager' },
  { problem: 'Validating a token-saving format for LLMs',
    note: 'A new serialisation format was being considered on reputation rather than evidence.',
    fix: 'Built a measurement tool comparing token counts across JSON, TOON and Markdown on production-like payloads.',
    result: 'Findings published on Medium', href: 'https://medium.com/wesionary-team/why-toon-is-not-always-the-right-choice-for-llm-pipelines-945766b4905e' },
];
export const highlights = [
  '1st place, company-wide internal hackathon at wesionaryTEAM',
  '11 merged open-source pull requests, including Ubuntu Desktop Installer and the Flutter framework',
  '10+ technical articles on software engineering, Linux and AI',
];
export const featuredPosts = [
  { title: 'Flutter Dio Cache', link: 'https://medium.com/wesionary-team/flutter-dio-cache-8fdc178acbcc', image: '/thumbs/flutter-dio-cache.svg' },
  { title: 'Continuous Improvement in Flutter Apps with Firebase A/B Testing', link: 'https://medium.com/wesionary-team/continuous-improvement-in-flutter-apps-with-firebase-a-b-testing-29dadecbec94' },
  { title: 'Why TOON Is Not Always the Right Choice for LLM Pipelines', link: 'https://medium.com/wesionary-team/why-toon-is-not-always-the-right-choice-for-llm-pipelines-945766b4905e' },
];
