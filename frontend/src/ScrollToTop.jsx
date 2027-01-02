import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

const jumpToTop = () => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
};

const ScrollToTop = () => {
    const { pathname, search } = useLocation();

    // Stop the browser from restoring the old scroll offset on refresh / Back
    useLayoutEffect(() => {
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
    }, []);

    // On every route change (including ?tour= query changes)
    useLayoutEffect(() => {
        jumpToTop();
        const raf = requestAnimationFrame(jumpToTop);
        return () => cancelAnimationFrame(raf);
    }, [pathname, search]);

    // Handle initial refresh / bfcache restore, which happens after React mounts
    useEffect(() => {
        const onLoad = () => requestAnimationFrame(jumpToTop);
        const onPageShow = () => requestAnimationFrame(jumpToTop);

        window.addEventListener("load", onLoad);
        window.addEventListener("pageshow", onPageShow);

        if (document.readyState === "complete") {
            onLoad();
        }

        return () => {
            window.removeEventListener("load", onLoad);
            window.removeEventListener("pageshow", onPageShow);
        };
    }, []);

    return null;
};

export default ScrollToTop;