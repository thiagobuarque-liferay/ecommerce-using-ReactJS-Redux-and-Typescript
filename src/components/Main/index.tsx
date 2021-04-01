import React, { useRef, useState, useEffect } from "react";
import { RouteComponentProps } from "react-router-dom";
// Styled Components
import { SMain } from "./Main.styles";
// Styles
import "./_animations.css";

interface props extends RouteComponentProps<any> {}

const Main: React.FC<props> = ({ history }) => {
	const firstRender = useRef(true);
	const [unloadComponent, setUnloadComponent] = useState(false);
	const $main = useRef<HTMLElement>(null);

	useEffect(() => {
		firstRender.current = false;
	});

	if (
		(history.location.pathname !== "/" && firstRender.current) ||
		unloadComponent
	)
		return null;
	else if (
		history.location.pathname !== "/" &&
		!firstRender.current &&
		!unloadComponent &&
		$main.current != null
	) {
		$main.current.classList.add("exit_main_animation");
		// window.scrollTo(0, 0);
		setTimeout(() => {
			setUnloadComponent(true);
		}, 600);
	}

	return (
		<SMain
			className="container"
			ref={$main}
			id="home_main"
			onClick={() => history.push("colecao_verao")}
			exit_animation_duration={10}
		>
			<div id="main-content">
				<p id="main_text">O VERÃO CHEGOU!</p>
				<p id="secondary_text">AS NOVAS TENDÊNCIAS TAMBÉM</p>
				<button type="button">CONFIRA!</button>
			</div>
		</SMain>
	);
};

export default Main;
