import { createRoot } from 'react-dom/client';
import { Guide } from './Guide';
import { Home } from './Home';

const guide = location.pathname.endsWith('/panduan.html');
createRoot(document.getElementById('root')!).render(guide ? <Guide /> : <Home />);
