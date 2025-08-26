import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../locales/en.json"
import fr from "../locales/fr.json"
import ru from "../locales/ru.json"
import jp from "../locales/jp.json"
import tr from "../locales/tr.json"
import am from "../locales/am.json"

const resources = {
    en: {
        translation: en
    },
    fr: {
        translation: fr
    },
    ru: {
        translation: ru
    },
    jp: {
        translation: jp
    },
    tr:{
        translation:tr
    },
    am:{
        translation:am
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "en",
        fallbackLng: 'ru',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;