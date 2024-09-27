import { Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Loader } from "./components/Loader";
import { NotAvailable } from "./pages/NotAvailable/NotAvailable";
import { NotFound } from "./pages/NotFound/NotFound";
import { Reader } from "./pages/Maze/Reader/Reader";
import { Maze } from "./pages/Maze/Maze";
import { useStore } from "./store/store";
import { PrivateCypherRoute } from "./PrivateCypherRoute";
import { BadEnding } from "./pages/Maze/BadEnding/BadEnding";

function App() {
  const { pathname } = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const { setDidEnter } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, []);
  useEffect(() => {
    setDidEnter(false);
  }, [setDidEnter]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<NotAvailable />} />
          <Route path="*" element={<NotFound />} />
          <Route element={<PrivateCypherRoute />}>
            <Route path="/reader" element={<Reader />} />
            <Route path="/bad_ending" element={<BadEnding />} />
          </Route>
          <Route path="/maze" element={<Maze />} />
          {/* <Route path="/neverland" element={<Neverland />} />
          <Route path="/mistake" element={<Mistake />} />
          <Route path="/consequences" element={<Consequences />} />
          <Route path="*" element={<NotFound />} /> */}
          {/* <Route path="/cypher" element={<Cypher />} />
          <Route element={<PrivateCypherRoute />}>
            <Route path="/asher" element={<Asher />} />
          </Route>
          <Route path="/warning" element={<Warning />} /> */}
        </Routes>
        {pathname !== "/cypher" &&
        pathname !== "/warning" &&
        pathname !== "/asher" &&
        pathname !== "*" &&
        pathname !== "/" &&
        pathname !== "/reader" &&
        pathname !== "/maze" ? ( // Добавляем условие для NotFound
          <Footer />
        ) : null}
      </div>
    </>
  );
}

export default App;
