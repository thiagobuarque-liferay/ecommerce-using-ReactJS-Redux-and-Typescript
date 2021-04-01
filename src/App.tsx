import React, { useState } from "react";
import { BrowserRouter as Router, Route } from "react-router-dom";

// Components
import Header from "./components/Header";
import Main from "./components/Main";
import ProductsContainer from "./components/Products_Container";
import Searcher from "./components/Searcher";
import Footer from "./components/Footer";
import Product from "./components/Product";

// Styles
import "./_normalize.css";
import "./_variables.css";
import "./index.css";
import "./App.css";

// Functions
import { fetchData } from "./data";

// Types
import { ISectionData } from "./data";

const App: React.FC = () => {
	const [sections, setSections] = useState([] as ISectionData[]);

	if (sections.length === 0) setSections(fetchData());

	return (
		<Router>
			<div className="App">
				<Header />
				<Route path="/" component={Main} />
				<Route path={["/:category/:value", "/"]} component={Searcher} />
				<Route path={"/p/:product"} component={Product} />
				{sections
					? sections.map((sectionData, i) => (
							<ProductsContainer
								key={i}
								section_title={sectionData.section_title}
								products={sectionData.products}
							/>
					  ))
					: ``}
				<Footer />
			</div>
		</Router>
	);
};

// Isto é um comentário!

export default App;
