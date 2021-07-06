import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Routes from "./Routes";

import "./_normalize.css";
import "./_variables.css";
import "./index.css";
import "./App.css";

export const ANIMATION_DURATION = 1000;

export const scrollPageToTop = () => {
	document.getElementsByTagName("html")[0].scrollTo(0, 0);
	window.scrollTo(0, 0);
};

const App: React.FC = () => {
	console.log("update");
	return (
		<Router>
			<div className="App">
				<Header />
				<Routes />
				<Footer />
			</div>
		</Router>
	);
};

export default App;
