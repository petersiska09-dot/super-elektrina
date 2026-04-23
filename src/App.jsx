import { useState, useEffect, lazy, Suspense, useRef } from "react";

const lazyPages = {
  "/":           lazy(() => import("./pages/SuperElektrinaHomepage")),
  "/preco-my":   lazy(() => import("./pages/PrecoMyPage")),
  "/sluzby":     lazy(() => import("./pages/SluzbyPage")),
  "/smart":      lazy(() => import("./pages/SmartPage")),
  "/cennik":     lazy(() => import("./pages/CennikPage")),
  "/referencie": lazy(() => import("./pages/ReferencePage")),
  "/kontakt":    lazy(() => import("./pages/KontaktPage")),
  "/gdpr":       lazy(() => import("./pages/GdprPage")),
};

const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

// Preload all pages after initial render
const preloadAll = () => {
  import("./pages/SuperElektrinaHomepage");
  import("./pages/PrecoMyPage");
  import("./pages/SluzbyPage");
  import("./pages/SmartPage");
  import("./pages/CennikPage");
  import("./pages/ReferencePage");
  import("./pages/KontaktPage");
  import("./pages/GdprPage");
  import("./pages/NotFoundPage");
};

window.navigate = (path) => {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new Event("routechange"));
};

export default function App() {
  const getPath = () => window.location.pathname || "/";
  const [path, setPath] = useState(getPath);
  const cacheRef = useRef({});

  // Preload all pages once after first render
  useEffect(() => {
    const id = typeof requestIdleCallback === "function"
      ? requestIdleCallback(() => preloadAll())
      : setTimeout(preloadAll, 2000);
    return () => {
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    const handler = () => {
      setPath(getPath());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("routechange", handler);
    window.addEventListener("popstate", handler);
    return () => {
      window.removeEventListener("routechange", handler);
      window.removeEventListener("popstate", handler);
    };
  }, []);

  const Page = lazyPages[path] ?? NotFoundPage;

  // Cache rendered pages so re-visits are instant
  if (!cacheRef.current[path]) {
    cacheRef.current[path] = <Page />;
  }

  return (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
      {cacheRef.current[path]}
    </Suspense>
  );
}
