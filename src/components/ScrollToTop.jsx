import { useEffect } from "react";
import { useLocation } from "react-router";

// Sempre que a URL muda, volta a página para o topo.
// Não desenha nada na tela (retorna null): só executa o efeito.
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        // "instant" evita a animação do scroll-behavior: smooth do App.css
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname]);

    return null;
}

export default ScrollToTop;
