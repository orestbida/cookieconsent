import { createRouter } from '@solidjs/router';
import Home from './pages/Home';
import About from './pages/About';

export const Router = createRouter({
    routes: [
        { path: '/', component: Home },
        { path: '/about', component: About }
    ]
});
