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

import QrCode from "qrcode";

import ErrorBox from "../errorbox";
import OutputBox from "../outputbox";
import Footer from "../footer";
import Header from "../header";

import { Props as OutputBoxProps } from "../outputbox/props";

import { useTranslation } from "react-i18next";

type UserInputEvent = React.FormEvent<HTMLTextAreaElement>;
type UserInputHandler = React.FormEventHandler<HTMLTextAreaElement>;

const App: React.FC = () => {
	const [output, setOutput] = React.useState(<></>);

	const createQrCode = async (input: string) => {
		try {
			const props: OutputBoxProps = {
				dataUri: await QrCode.toDataURL(input),
				previewContent: await QrCode.toString(input, { margin: 0 }),
			};

			setOutput(<OutputBox {...props} />);
		} catch (error) {
			setOutput(<ErrorBox error={error as Error} />);
		}
	};

	React.useEffect(() => {
		createQrCode("").catch((error) => {
			setOutput(<ErrorBox error={error as Error} />);
		});
	}, []);

	const onInputUserInput: UserInputHandler = async (event: UserInputEvent) => {
		event.preventDefault();
		await createQrCode(event.currentTarget.value);
	};

	const { t } = useTranslation();

	return (
		<>
			<Header />

			<textarea onInput={onInputUserInput} placeholder={t("userInputPrompt")} />

			{output}

			<Footer />
		</>
	);
};

export default App;
