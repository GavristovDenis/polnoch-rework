import consequencesVideo from "../../assets/consequencesVideo.mp4";
import { Button } from "../../components/Button";
import consequencesGif from "../../assets/consequencesGif.gif";
import { useEffect } from "react";

export const Consequences = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Прокручиваем страницу вверх
  }, []);
  return (
    <div className="track_page">
      {window.screen.width < 700 ? (
        <div className="track_page_top_block">
          <div className="track_page_track_info">
            <span className="track_page_track_name"> тяжелых последствий</span>{" "}
            <br />
            <br /> <span className="track_page_band_name">без обид</span>
          </div>
          <img
            src={consequencesGif}
            alt="тяжелых последствий"
            className="track_page_video"
          />

          <Button to="https://band.link/bb_error" />
        </div>
      ) : (
        <div className="track_page_top_block">
          {window.screen.width < 1100 ? (
            <img
              src={consequencesGif}
              alt="тяжёлых последствий"
              className="track_page_video"
            />
          ) : (
            <video autoPlay loop muted className="track_page_video">
              <source src={consequencesVideo} type="video/mp4" />
            </video>
          )}

          <div className="track_info_and_play_button">
            <div className="track_page_track_info">
              <span className="track_page_track_name">
                {" "}
                тяжелых последствий
              </span>{" "}
              <br />
              <br /> <span className="track_page_band_name">без обид</span>
            </div>
            <Button to="https://band.link/psldstv" />
          </div>
        </div>
      )}
      <div className="track_page_bottom_block">
        <div className="youtube_video_consequences">
          <iframe
            src={`https://player.vimeo.com/video/1003986569?autoplay=1&muted=1&loop=1`}
            width={
              window.screen.width <= 500
                ? "319"
                : window.screen.width <= 1024
                ? "500"
                : "478"
            }
            height={
              window.screen.width <= 500
                ? "550"
                : window.screen.width <= 1024
                ? "680"
                : "850"
            }
            frameBorder="0"
            allow="autoplay"
            allowFullScreen
            title="Vimeo Video"
          ></iframe>
        </div>
        <div className="track_text">
          "ожидания всегда работают против тебя"
          <br />
          <br />
          <br />
          как любезно с его стороны было дать мне буквальную инструкцию. хотя
          будем честны, это больше тянет на издевательство. как искренне
          захотеть того, чего ты больше всего боишься? слишком сложноустроенный
          замок для простого самообмана. то есть, чтобы сбежать, я должен
          мечтать о заточении. но раз так, не захочу ли я вернуться в клетку
          после освобождения? как сохранить истинную цель, когда весь путь
          построен на отрицании этой самой цели?
          <br />
          <br />
          <br />
          до боли знакомый бред. я вернулся, потому что не мог больше выносить
          своё тотальное бессилие. а теперь мне нужно в это бессилие влюбиться.
          я сам виноват. и все ужасы, случившиеся здесь, произошли именно по
          этой причине. стены будто сужаются. чтобы вернуть разум, я должен
          сойти с ума. как тот монстр, крики которого разносятся по всей башне.
          <br />
          <br />
          <br />
          никогда не забуду её обезображенное искалеченное лицо. он сказал, что
          когда-то от неё часами не могли оторвать взгляд. мне же хватило
          секунды, чтобы бежать без оглядки как можно быстрее. страшно подумать,
          кого ещё я здесь встречу.
          <br />
          <br />
          <br />
          мне необходимо выбраться. но я не смогу пройти мимо них. эти коридоры
          - их дом, здесь они чувствуют и предугадывают каждый мой шаг. чтобы я
          ни делал, ожидания всегда работают против меня. запомни. запомни
        </div>
      </div>
    </div>
  );
};
