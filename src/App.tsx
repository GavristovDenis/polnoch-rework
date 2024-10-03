import { Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Loader } from "./components/Loader";
import { NotFound } from "./pages/NotFound/NotFound";
import { Reader } from "./pages/Maze/Reader/Reader";
import { Maze } from "./pages/Maze/Maze";
import { useStore } from "./store/store";
import { PrivateCypherRoute } from "./PrivateCypherRoute";
import { Main } from "./pages/Maze/Main/Main";
import { Cypher } from "./pages/Cypher/Cypher";
import { RunAwayPage } from "./pages/Maze/RunAwayPage/RunAwayPage";
import { Light } from "./pages/Maze/Light/Light";
import { Labyrynth } from "./pages/Maze/Labyrynth/Labyrynth";
import { Labyrynth2 } from "./pages/Maze/Labyrynth/Labyrynth2";
import { Labyrynth3 } from "./pages/Maze/Labyrynth/Labyrynth3";
import { Labyrynth4 } from "./pages/Maze/Labyrynth/Labyrynth4";
import { Labyrynth5 } from "./pages/Maze/Labyrynth/Labyrynth5";
import { Labyrynth6 } from "./pages/Maze/Labyrynth/Labyrynth6";
import { Labyrynth7 } from "./pages/Maze/Labyrynth/Labyrynth7";
import { Labyrynth8 } from "./pages/Maze/Labyrynth/Labyrynth8";
import { Labyrynth9 } from "./pages/Maze/Labyrynth/Labyrynth9";
import { ExtraLabyrynth2 } from "./pages/Maze/Labyrynth/ExtraLabyrynth2";
import { ExtraLabyrynth3 } from "./pages/Maze/Labyrynth/ExtraLabyrynth3";
import { ExtraLabyrynth4 } from "./pages/Maze/Labyrynth/ExtraLabyrynth4";
import { ExtraLabyrynth5 } from "./pages/Maze/Labyrynth/ExtraLabyrynth5";
import { ExtraLabyrynth6 } from "./pages/Maze/Labyrynth/ExtraLabyrynth6";
import { ExtraLabyrynth7 } from "./pages/Maze/Labyrynth/ExtraLabyrynth7";
import { ExtraLabyrynth8 } from "./pages/Maze/Labyrynth/ExtraLabyrynth8";
import { ExtraLabyrynth9 } from "./pages/Maze/Labyrynth/ExtraLabyrynth9";
import { ExtraLabyrynth10 } from "./pages/Maze/Labyrynth/ExtraLabyrynth10";
import { BadLabyrynth1 } from "./pages/Maze/Labyrynth/BadLabyrynth1";
import { BadLabyrynth2 } from "./pages/Maze/Labyrynth/BadLabyrynth2";
import { BadLabyrynth3 } from "./pages/Maze/Labyrynth/BadLabyrynth3";
import { End } from "./pages/End/End";
import { ExtraEnd } from "./pages/Maze/ExtraEnd/ExtraEnd";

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
          <Route path="/" element={<Main />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/light" element={<Light />} />
          <Route element={<PrivateCypherRoute />}>
            <Route path="/reader" element={<Reader />} />
            <Route path="/cypher" element={<Cypher />} />
            <Route path="/run_away" element={<RunAwayPage />} />
            <Route path="/maze" element={<Maze />} />
            <Route path="/labyrynth" element={<Labyrynth />} />
            <Route path="/2" element={<Labyrynth2 />} />
            <Route path="/3" element={<Labyrynth3 />} />
            <Route path="/4" element={<Labyrynth4 />} />
            <Route path="/5" element={<Labyrynth5 />} />
            <Route path="/6" element={<Labyrynth6 />} />
            <Route path="/7" element={<Labyrynth7 />} />
            <Route path="/8" element={<Labyrynth8 />} />
            <Route path="/9" element={<Labyrynth9 />} />
            <Route path="/11" element={<ExtraLabyrynth2 />} />
            <Route path="/12" element={<ExtraLabyrynth3 />} />
            <Route path="/13" element={<ExtraLabyrynth4 />} />
            <Route path="/14" element={<ExtraLabyrynth5 />} />
            <Route path="/15" element={<ExtraLabyrynth6 />} />
            <Route path="/16" element={<ExtraLabyrynth7 />} />
            <Route path="/17" element={<ExtraLabyrynth8 />} />
            <Route path="/18" element={<ExtraLabyrynth9 />} />
            <Route path="/19" element={<ExtraLabyrynth10 />} />
            <Route path="/21" element={<BadLabyrynth1 />} />
            <Route path="/22" element={<BadLabyrynth2 />} />
            <Route path="/23" element={<BadLabyrynth3 />} />
            <Route path="/extra_end" element={<ExtraEnd />} />
            <Route path="/end" element={<End />} />
          </Route>

          {/* <Route path="/neverland" element={<Neverland />} />
          <Route path="/mistake" element={<Mistake />} />
          <Route path="/consequences" element={<Consequences />} />
          <Route path="*" element={<NotFound />} /> */}
          {/*  />
          <Route element={<PrivateCypherRoute />}>
            <Route path="/asher" element={<Asher />} />
          </Route>
          <Route path="/warning" element={<Warning />} /> */}
        </Routes>
        {/* {pathname !== "/cypher" &&
        pathname !== "/warning" &&
        pathname !== "/asher" &&
        pathname !== "*" &&
        pathname !== "/" &&
        pathname !== "/reader" &&
        pathname !== "/maze" ? (
          <Footer />
        ) : null} */}
      </div>
    </>
  );
}

export default App;
