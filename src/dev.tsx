import { createRoot } from 'react-dom/client';
import { Guide } from './Guide';
import { FormasiPage } from './FormasiPage';
import { Home } from './Home';
import { MathPage } from './MathPage';
import { WeeklyTest } from './WeeklyTest';
import { currentPage } from './document';

const page = currentPage(location.pathname);
createRoot(document.getElementById('root')!).render(page === 'guide' ? <Guide /> :
  page === 'math' ? <MathPage /> : page === 'weekly' ? <WeeklyTest /> :
  page === 'formasi' ? <FormasiPage /> : <Home />);
