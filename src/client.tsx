import { hydrateRoot } from 'react-dom/client';
import { Home } from './Home';
import { FormasiPage } from './FormasiPage';
import { MathPage } from './MathPage';
import { WeeklyTest } from './WeeklyTest';
import { currentPage } from './document';

const page = currentPage(location.pathname);
hydrateRoot(document.getElementById('root')!, page === 'math' ? <MathPage /> :
  page === 'weekly' ? <WeeklyTest /> : page === 'formasi' ? <FormasiPage /> : <Home />);
