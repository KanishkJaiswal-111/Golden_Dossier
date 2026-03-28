const fs = require('fs');

const filesToDel = [
  'src/app/analyzer',
  'src/app/assistant',
  'src/app/about',
  'src/app/api/check',
  'src/app/api/extract-claims',
  'src/app/api/preprocess',
  'src/app/api/translate',
  'src/lib/factcheck.ts',
  'src/lib/news.ts',
  'src/lib/search.ts',
  'src/lib/translate.ts',
  'src/lib/scraper.ts',
  'src/components/Navbar.tsx',
  'src/components/Sidebar.tsx',
  'src/components/RightSidebar.tsx',
  'src/components/PostCard.tsx',
  'src/components/HistoryPanel.tsx'
];

filesToDel.forEach(f => {
  try { fs.rmSync(f, {recursive: true, force: true}); } catch(e){}
});

// Copy types
fs.copyFileSync('frontend/src/types.ts', 'src/lib/types.ts');

// Relocate App.tsx as page.tsx
let appContent = fs.readFileSync('frontend/src/App.tsx', 'utf8');
appContent = appContent.replace("from './types';", "from '../lib/types';");
appContent = appContent.replace("from './InvestigationView';", "from '../components/InvestigationView';");
appContent = appContent.replace("from './AIChatAssistant';", "from '../components/AIChatAssistant';");
appContent = appContent.replace("from './LoginView';", "from '../components/LoginView';");

appContent = '"use client";\n' + appContent;
fs.writeFileSync('src/app/page.tsx', appContent);

// Fix InvestigationView imports
let invContent = fs.readFileSync('src/components/InvestigationView.tsx', 'utf8');
invContent = invContent.replace("from '../lib/types';", "from '../lib/types';").replace("from '../lib/frontend-types';", "from '../lib/types';");
fs.writeFileSync('src/components/InvestigationView.tsx', invContent);

// Modify App layout to just return children
fs.writeFileSync('src/app/layout.tsx', `import type { Metadata } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import './globals.css';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });
const newsreader = Newsreader({ variable: '--font-newsreader', subsets: ['latin'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  title: 'Golden Dossier',
  description: 'Golden Dossier Intelligence System'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${inter.variable} \${newsreader.variable} dark\`}>
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}`);

console.log('Cleanup script finished successfully');
