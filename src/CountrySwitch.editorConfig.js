import { hidePropertiesIn } from "@mendix/pluggable-widgets-tools";

export function getProperties(values, defaultProperties) {
    if (values.languages) {
        hidePropertiesIn(defaultProperties, values, ["enumeration"]);
    } else {
        hidePropertiesIn(defaultProperties, values, [
            "languageCode",
            "languageDescription",
            "selectedLanguage",
            "onLanguageSelect"
        ]);
    }

    return defaultProperties;
}

export function check(values) {
    const errors = [];

    if (!values.enumeration && !values.languages) {
        errors.push({
            property: "enumeration",
            message: "Configure either an enumeration or a language entity data source."
        });
        errors.push({
            property: "languages",
            message: "Configure either an enumeration or a language entity data source."
        });
    }

    if (values.languages && !values.selectedLanguage) {
        errors.push({
            property: "selectedLanguage",
            message: "Bind the current language association, for example User_Language/Language."
        });
    }

    return errors;
}
