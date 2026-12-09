/** Canonical site configuration, download links, and structured FAQ entries for Bond AI. */
export const SITE = {
  url: 'https://bond-website-zeta.vercel.app',
  name: 'Bond AI',
  title: 'Bond AI — Download Bond Desktop for Windows (Multi-Agent Terminal Hub)',
  description:
    'Official Windows download portal for Bond AI Desktop (v1.0.0). Run Claude Code, Gemini CLI, OpenAI Codex, Grok, and Ollama local models in native ConPTY terminal grids.',
  version: '1.0.0',
  logoPath: '/assets/bond-logo.png',
  logoWidth: 245,
  logoHeight: 235,
  youtubeUrl: 'https://youtube.com/@krishnatech-ind?si=divbfYPKeEpRVIB1',
  installerDownloadUrl:
    'https://github.com/Krishna5567/BOND/releases/download/v1.0.0/Bond-Setup-x64.exe',
  portableDownloadUrl:
    'https://github.com/Krishna5567/BOND/releases/download/v1.0.0/Bond-Portable-x64.exe',
  keywords: [
    'Bond AI',
    'Bond Desktop',
    'Bond AI download',
    'Bond Desktop Windows',
    'Bond-Setup-x64.exe',
    'multi-agent AI terminal',
    'Windows ConPTY terminal hub',
    'Claude Code Windows',
    'Gemini CLI desktop',
    'OpenAI Codex desktop',
    'Ollama local LLM terminal',
    'Krishna Tech Bond AI',
  ],
  faqs: [
    {
      question: 'Is Bond completely free to use?',
      answer:
        'Yes, Bond is free and open-source software licensed under Apache-2.0. There are no subscriptions or hidden charges. You bring your own API keys or run free local models with Ollama.',
    },
    {
      question: 'Installer vs Portable: Which should I download?',
      answer:
        'If you want automated Desktop and Start Menu shortcuts and full file associations, use the Setup Installer. If you want zero installation without registry changes, use the Portable version.',
    },
    {
      question: 'How do I get help or tutorials?',
      answer:
        'Check out the official video tutorials on the Krishna Tech YouTube channel.',
    },
    {
      question: 'Why does Windows show a SmartScreen warning?',
      answer:
        'Microsoft SmartScreen flags newly published executables until they accumulate global download reputation. Simply click "More info" and then "Run anyway" to proceed safely.',
    },
  ],
} as const;
