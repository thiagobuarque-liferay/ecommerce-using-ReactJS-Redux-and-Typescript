import React from "react";
import { SHeader } from "./Header.styles";

import { ReactComponent as Cart } from "../../media/icons/ecommerce/044-shopping cart.svg";
import logo from "../../media/clothing_store_logo.png";

interface props {}
const Header: React.FC<props> = () => {
	return (
		<SHeader>
			<div id="nav_content">
				<a href="/">
					<img src={logo} alt="julia clothing logo" id="nav_logo" />
				</a>

				<div id="nav__cart_container">
					<Cart className="icon" />
					<div>2</div>
				</div>
			</div>
		</SHeader>
	);
};

export default Header;
