import React, { Fragment, useState } from "react";
import { Route, Switch, RouteComponentProps } from "react-router-dom";

import Main from "./components/Main";
import ProductsContainer from "./components/Products_Container";
import Searcher from "./components/Searcher";
import Product from "./components/Product";
import Cart from "./components/Cart";

import Checkout from "./pages/Checkout";

import { fetchData } from "./data";

import { ISectionData } from "./data";

const Routes: React.FC = () => {
	const [sections, setSections] = useState([] as ISectionData[]);

	if (sections.length === 0) setSections(fetchData());

	return (
		<Fragment>
			<Route
				path="/"
				render={(props: RouteComponentProps) => (
					<Fragment>
						<Main {...props} />
						<Cart {...props} />
					</Fragment>
				)}
			/>
			<Route exact path={["/s/:value", "/p/:product", "/"]} component={Searcher} />
			<Switch>
				<Route path="/p/:productName" component={Product} />
				<Route path="/checkout" component={Checkout} />
				<Route path="/error-404" render={() => <div>Página não encontrada!</div>} />
			</Switch>
			<Route
				path="/"
				render={(props: RouteComponentProps) =>
					!props.history.location.pathname.includes("/checkout") &&
					!props.history.location.pathname.includes("/error") ? (
						<Fragment>
							{sections
								? sections.map((sectionData, i) => (
										<ProductsContainer
											key={i}
											section_title={sectionData.section_title}
											products={sectionData.products}
										/>
								  ))
								: ``}
						</Fragment>
					) : (
						``
					)
				}
			/>
		</Fragment>
	);
};

export default Routes;
