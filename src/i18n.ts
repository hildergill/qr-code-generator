/*
	Copyright 2024-2026 Hilder Gill (https://github.com/hildergill)

	Licensed under the Apache License, Version 2.0 (the "License");
	you may not use this file except in compliance with the License.
	You may obtain a copy of the License at

		http://www.apache.org/licenses/LICENSE-2.0

	Unless required by applicable law or agreed to in writing, software
	distributed under the License is distributed on an "AS IS" BASIS,
	WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
	See the License for the specific language governing permissions and
	limitations under the License.
*/

import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import de from "./locales/de.json";
import zh from "./locales/zh.json";
import zh_Hant from "./locales/zh_Hant.json";
import ja from "./locales/ja.json";
import ko from "./locales/ko.json";

i18next
	.use(I18nextBrowserLanguageDetector)
	.use(initReactI18next)
	.init({
		fallbackLng: "en",
		supportedLngs: ["en", "es", "fr", "de", "zh", "zh_Hant", "ja", "ko"],
		resources: { en, es, fr, de, zh, zh_Hant, ja, ko },
		detection: {
			order: ["querystring", "navigator"],
		},
	});

export default i18next;
