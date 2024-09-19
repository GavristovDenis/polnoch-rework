export const NotAvailable = () => {
  const width = window.screen.width;
  return (
    <div className="not_available_container">
      <div className="hero-container">
        {width < 500 ? (
          <>
            <h2 className="hero glitch layers" data-text="ошибка 980665">
              <span
                style={{
                  fontSize: "30px",
                  display: "flex",
                  justifyContent: "center",
                  width: "103%",
                }}
              >
                ошибка 980665
              </span>
            </h2>
            <h2 className="hero glitch layers" data-text="доступ заблокирован">
              доступ <br />
              <br />
              заблокирован
            </h2>
          </>
        ) : (
          <>
            <h2 className="hero glitch layers" data-text="ошибка 980665">
              <span style={{ fontSize: "40px" }}>ошибка 980665</span>
            </h2>
            <br />
            <h2 className="hero glitch layers" data-text="доступ заблокирован">
              доступ заблокирован
            </h2>
          </>
        )}
      </div>
    </div>
  );
};
