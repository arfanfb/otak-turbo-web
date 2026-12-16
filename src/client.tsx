import { hydrateRoot } from 'react-dom/client';
import { Home } from './Home';
import { MathPage } from './MathPage';
import { currentPage } from './document';

const page = currentPage(location.pathname);
hydrateRoot(document.getElementById('root')!, page === 'math' ? <MathPage /> : <Home />);
