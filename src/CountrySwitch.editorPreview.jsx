export function preview({ showFlags }) {
    const displayFlags = showFlags !== false;

    return (
        <div className="countryswitch mx-radiobuttons">
            <div className="form-control">
                {displayFlags ? (
                    <span className="fp us"></span>
                ) : (
                    <svg
                        className="countryswitch__globe"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                        <path d="M2 12h20"></path>
                    </svg>
                )}
                &nbsp;
                <span className="countryswitch__selected-code">EN</span>
                <svg
                    className="countryswitch__chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="m6 9 6 6 6-6"></path>
                </svg>
            </div>
        </div>
    );
}

export function getPreviewCss() {
    return require("./ui/CountrySwitch.css");
}
