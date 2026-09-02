import "./ui/CountrySwitch.css";
import { useState, useEffect } from "react";

function normalizeLanguageCode(code) {
  return code ? String(code).trim().replace(/-/g, "_").toLowerCase() : "";
}

const LANGUAGE_FLAG_FALLBACKS = {
  cs: "cz",
  da: "dk",
  el: "gr",
  en: "gb",
  ja: "jp",
  ko: "kr",
  sv: "se",
  uk: "ua",
  us: "us",
  zh: "cn"
};

function toFlagCode(code) {
  if (!code) {
    return "";
  }

  const normalized = normalizeLanguageCode(code);
  const parts = normalized.split("_").filter(Boolean);
  const region = parts.length > 1 ? parts[parts.length - 1] : parts[0];

  return LANGUAGE_FLAG_FALLBACKS[region] || region;
}

function toShortCode(code) {
  if (!code) {
    return "";
  }

  const normalized = normalizeLanguageCode(code);
  const parts = normalized.split("_").filter(Boolean);

  return (parts[0] || "").toUpperCase();
}

function getLinkedString(listAttribute, item) {
  if (!listAttribute || !item) {
    return "";
  }

  const attributeValue = listAttribute.get(item);
  return attributeValue && attributeValue.value != null ? String(attributeValue.value) : "";
}

function executeAction(action) {
  if (action && action.canExecute && !action.isExecuting) {
    action.execute();
  }
}

function toLanguageOption(item, languageCode, languageDescription) {
  const code = getLinkedString(languageCode, item);
  const description = languageDescription ? getLinkedString(languageDescription, item) : "";

  return {
    key: item.id,
    value: code,
    label: toShortCode(code) || code,
    flag: toFlagCode(code),
    title: description,
    item
  };
}

export const CountrySwitch = ({
  enumeration,
  languages,
  languageCode,
  languageDescription,
  selectedLanguage,
  onEnumChange,
  onLanguageSelect,
  showFlags,
  ...rest
}) => {
    const id = rest.id || "";
    const style = rest.class || "";
    const widgetName = rest.name || "";
    const tIndex = rest.TabIndex || "";
    const radioGroupName = widgetName || id || "CountrySwitch";
    const displayFlags = showFlags !== false;

    const useLanguageSource = Boolean(languages && languageCode);
    const isEnumAvailable = !useLanguageSource && enumeration && enumeration.status === "available";
    const isLanguageAvailable = useLanguageSource && languages.status === "available" && Array.isArray(languages.items);

    const [countryLabels, setCountryLabels] = useState({});

    useEffect(() => {
      if (!isEnumAvailable || !enumeration.universe) {
        return;
      }

      const labels = {};
      enumeration.universe.forEach(value => {
        labels[value] = enumeration.formatter.format(value);
      });
      setCountryLabels(labels);
    }, [enumeration, isEnumAvailable]);

    const languageOptions = isLanguageAvailable
      ? languages.items.map(item => toLanguageOption(item, languageCode, languageDescription))
      : [];

    const enumOptions =
      isEnumAvailable && enumeration.universe
        ? enumeration.universe.map(country => ({
            key: country,
            value: country,
            label: countryLabels[country] || country,
            flag: toFlagCode(country)
          }))
        : [];

    const options = useLanguageSource ? languageOptions : enumOptions;
    const selectedLanguageItem =
      selectedLanguage && selectedLanguage.status === "available" ? selectedLanguage.value : undefined;
    const selectedLanguageOption = selectedLanguageItem
      ? languageOptions.find(option => option.item && option.item.id === selectedLanguageItem.id) ||
        (() => {
            const option = toLanguageOption(selectedLanguageItem, languageCode, languageDescription);
            return option.value ? option : undefined;
        })()
      : undefined;
    const selectedOption = useLanguageSource
      ? selectedLanguageOption
      : enumOptions.find(option => option.value === (enumeration && enumeration.value));
    const selectedFlag = selectedOption ? selectedOption.flag : "";
    const selectedShortCode = useLanguageSource && selectedOption ? selectedOption.label : "";

    function changeSelection(event) {
      const newValue = event.target.value;

      if (useLanguageSource) {
        const option = languageOptions.find(item => String(item.key) === newValue);
        if (!option) {
          return;
        }

        const associationConfigured =
          selectedLanguage && selectedLanguage.status === "available" && !selectedLanguage.readOnly;

        if (associationConfigured) {
          selectedLanguage.setValue(option.item);
        }

        if (onLanguageSelect) {
          executeAction(onLanguageSelect.get(option.item));
        }

        if (!associationConfigured) {
          executeAction(onEnumChange);
        }
        return;
      }

      if (isEnumAvailable) {
        enumeration.setValue(newValue);
      }
    }

    return (
      <div id={id} className={`countryswitch mx-radiobuttons ${widgetName} ${style}`}>
        <div className="form-control" tabIndex={tIndex} title={selectedOption && selectedOption.title}>
          {displayFlags ? <span className={`fp ${selectedFlag}`}></span> : null}
          {selectedShortCode ? <span className="countryswitch__selected-code">{selectedShortCode}</span> : null}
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
        <ul className="countryswitch__list">
          {options.map(option => {
            const optionId = `${radioGroupName}_${option.key}`;

            return (
              <li className={optionId} key={optionId}>
                <input
                  id={optionId}
                  type="radio"
                  name={radioGroupName}
                  value={option.key}
                  onChange={changeSelection}
                  checked={Boolean(selectedOption && selectedOption.key === option.key)}
                ></input>
                <label className="control-label" htmlFor={optionId} title={option.title}>
                  {displayFlags ? <span className={`fp ${option.flag}`}></span> : null}
                  <span className="control-label-name">{option.label}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    );
};
