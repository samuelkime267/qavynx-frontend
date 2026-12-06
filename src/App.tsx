import { Route, Routes, useLocation } from "react-router-dom";
import { pages } from "@/data/pages.data";
import { AuthSideImg, ErrorBoundary, Header, Sidebar } from "@/components";
import { useState } from "react";
import { useScrollToTopOnPathChange } from "@/utils";

function App() {
  useScrollToTopOnPathChange();
  const { pathname } = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const isLanding = pathname === "/";

  const routes = (
    <Routes>
      {pages.map(({ Component, path }, i) => (
        <Route key={i} path={path} element={<Component />} />
      ))}
    </Routes>
  );

  if (isLanding) {
    return <div className="w-full min-h-screen">{routes}</div>;
  }

  return (
    <div className="flex items-start justify-start relative w-full">
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <AuthSideImg />
      <div className="w-full flex items-start justify-start flex-col">
        <Header
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
        <div className="w-full min-h-[calc(100vh-4.75rem)] bg-bg rounded-bl-2xl overflow-x-hidden">
          <ErrorBoundary key={pathname}>{routes}</ErrorBoundary>
        </div>
      </div>
    </div>
  );
}

export default App;
