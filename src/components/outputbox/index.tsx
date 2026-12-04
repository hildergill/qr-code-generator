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

import React from "react";
import Props from "./props";
import Styles from "./styles.module.css";
import { useTranslation } from "react-i18next";

const OutputBox: React.FC<Props> = (props: Props) => {
	const previewBox = React.createRef<HTMLDivElement>();

	React.useEffect(() => {
		previewBox.current!.innerHTML = props.previewContent;
		document.querySelector("svg")!.setAttribute("role", "none");
	});

	const { t } = useTranslation();

	return (
		<output className={Styles.outputBox}>
			<div className={Styles.qrCodePreview} ref={previewBox} />

			<a className={Styles.downloadLink} href={props.dataUri} download>
				<p>{t("downloadLinkText")}</p>
			</a>
		</output>
	);
};

export default OutputBox;
