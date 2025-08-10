import { Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Loader } from "./components/Loader";
import { NotFound } from "./pages/NotFound/NotFound";
import { Reader } from "./pages/Maze/Reader/Reader";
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
import { ExtraLabyrynth1 } from "./pages/Maze/Labyrynth/ExtraLabyrynth1";
import { ExtraLabyrynth2 } from "./pages/Maze/Labyrynth/ExtraLabyrynth2";
import { BadLabyrynth1 } from "./pages/Maze/Labyrynth/BadLabyrynth1";
import { BadLabyrynth2 } from "./pages/Maze/Labyrynth/BadLabyrynth2";
import { BadLabyrynth3 } from "./pages/Maze/Labyrynth/BadLabyrynth3";
import { End } from "./pages/End/End";
import { ExtraEnd } from "./pages/Maze/ExtraEnd/ExtraEnd";
import { Beauty } from "./pages/Maze/Beauty/Beauty";
import { GameOver } from "./pages/Maze/Beauty/GameOver";
import { DlcEnd } from "./pages/Maze/Beauty/Selectors/DlcEnd";
import { EndVideo } from "./pages/Maze/Beauty/EndVideo";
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

          <Route element={<PrivateCypherRoute />}>
            <Route path="/light" element={<Light />} />
            <Route path="/reader" element={<Reader />} />
            <Route path="/cypher" element={<Cypher />} />
            <Route path="/run_away" element={<RunAwayPage />} />
            {/* <Route path="/maze" element={<Maze />} /> */}
            <Route path="/labyrynth" element={<Labyrynth />} />
            <Route path="/2" element={<Labyrynth2 />} />

            <Route path="/4" element={<Labyrynth4 />} />
            <Route path="/5" element={<Labyrynth5 />} />
            <Route path="/6" element={<Labyrynth6 />} />
            <Route path="/7" element={<Labyrynth7 />} />
            <Route path="/8" element={<Labyrynth8 />} />
            <Route path="/9" element={<Labyrynth9 />} />
            <Route path="/11" element={<ExtraLabyrynth1 />} />
            <Route path="/21" element={<BadLabyrynth1 />} />
            <Route path="/22" element={<BadLabyrynth2 />} />
            <Route path="/23" element={<BadLabyrynth3 />} />
            <Route path="/extra_end" element={<ExtraEnd />} />
            <Route path="/end" element={<End />} />
            <Route path="/3" element={<Labyrynth3 />} />
            <Route path="/12" element={<ExtraLabyrynth2 />} />
            <Route path="/beauty" element={<Beauty />} />
            <Route path="/game_over" element={<GameOver />} />
            <Route path="/dlc_end" element={<DlcEnd />} />
            <Route path="/dlc_video" element={<EndVideo />} />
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
