import { createRoot } from 'react-dom/client';
import { Guide } from './Guide';
import { Home } from './Home';
import { MathPage } from './MathPage';
import { currentPage } from './document';

const page = currentPage(location.pathname);
createRoot(document.getElementById('root')!).render(page === 'guide' ? <Guide /> : page === 'math' ? <MathPage /> : <Home />);
