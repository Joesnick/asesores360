import { useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';

const ScrollToTop = () => {
    const { pathname, hash, key } = useLocation();

    // key cambia en cada clic, así repetir el mismo enlace del menú vuelve a desplazar.
    useLayoutEffect(() => {
        if (!hash) { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); return undefined; }
        const scrollToSection = (behavior) => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
        if (document.readyState === 'complete') { scrollToSection('smooth'); return undefined; }
        // Carga directa con #seccion (ej. enlace externo): esperar a que la página termine de cargar.
        const onLoad = () => scrollToSection('instant');
        window.addEventListener('load', onLoad);
        return () => window.removeEventListener('load', onLoad);
    }, [pathname, hash, key]);

    return null;
}

export default ScrollToTop;
