import { Route, Routes } from "react-router-dom";
import { MainPage } from "./pages/MainPage/MainPage";
import { Neverland } from "./pages/Neverland/Neverland";
import { Mistake } from "./pages/Mistake/Mistake";
import { NotFound } from "./pages/NotFound/NotFound";
import { Footer } from "./components/Footer";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Loader } from "./components/Loader";
import { Cypher } from "./pages/Cypher/Cypher";
import { Warning } from "./pages/Warning/Warning";
import { PrivateCypherRoute } from "./PrivateCypherRoute";
import { Asher } from "./pages/Asher/Asher";

function App() {
  const { pathname } = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/neverland" element={<Neverland />} />
          <Route path="/mistake" element={<Mistake />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/cypher" element={<Cypher />} />
          <Route element={<PrivateCypherRoute />}>
            <Route path="/asher" element={<Asher />} />
          </Route>
          <Route path="/warning" element={<Warning />} />
        </Routes>
        {pathname !== "/cypher" &&
        pathname !== "/warning" &&
        pathname !== "/asher" &&
        pathname !== "/not_found" ? ( // Добавляем условие для NotFound
          <Footer />
        ) : null}
      </div>
    </>
  );
}

export default App;
