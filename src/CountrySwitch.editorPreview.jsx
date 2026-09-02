export function preview({ showFlags }) {
    const displayFlags = showFlags !== false;

    return (
        <div className="countryswitch mx-radiobuttons">
            <div className="form-control">
                {displayFlags ? <span className="fp us"></span> : null}
                &nbsp;
                <span className="countryswitch__selected-code">EN</span>
                <div className="countryswitch__chevron">
                  <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                  >
                      <path d="M4,6l4,4l4-4H4z" />
                  </svg>
                </div>
            </div>
        </div>
    );
}

export function getPreviewCss() {
    return require("./ui/CountrySwitch.css");
}
