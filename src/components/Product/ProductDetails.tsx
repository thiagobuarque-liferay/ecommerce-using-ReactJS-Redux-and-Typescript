import React, { useRef, useState } from "react";

import {
	SProductDetails,
	SProductPrice,
	SProductSizes,
	SProductColors,
	SDesktopButtonsContainer,
	SBtnAddToCart,
	SBtnBuy,
	SCalculateShipping,
} from "./ProductDetails.styles";
import { ReactComponent as IconAddToCart } from "../../media/icons/004-shopping cart.svg";

import { IProduct } from "../../data";

const selectSize = (e: { target: any }): void => {
	const $selectedPrice = document.getElementsByClassName("size_focus")[0];

	$selectedPrice?.classList.remove("size_focus");
	e.target?.classList.add("size_focus");
};

const selectColor = (e: { target: any }): void => {
	const $selectedPrice = document.getElementsByClassName("color_focus")[0];

	$selectedPrice?.classList.remove("color_focus");
	e.target?.classList.add("color_focus");
};

interface props {
	data: IProduct;
}
const ProductDetails: React.FC<props> = ({ data }) => {
	const $desktopButton = useRef<HTMLDivElement>(null);

	const [firstRender, setFirstRender] = useState(true);
	const [showDesktopButtons, setShowDesktopButtons] = useState(window.innerWidth <= 520 ? false : true);

	const handleResize = (): void => {
		if (window.innerWidth <= 520) {
			setShowDesktopButtons(false);
		} else {
			setShowDesktopButtons(true);
		}
	};

	const handleCalculateShipping = (e: any): void => {
		e.preventDefault();
	};

	useState(() => {
		if (firstRender) {
			setFirstRender(false);
			window.addEventListener("resize", handleResize);
		}
	});

	return (
		<SProductDetails>
			<SProductPrice id="product_price_container">
				{data.old_price ? <span id="product_old_price">R$ {data.old_price}</span> : ``}
				<span id="product_new_price">R$ {data.new_price}</span>
			</SProductPrice>
			<SProductSizes id="product_sizes_container">
				<span className="product_section_label">Tamanhos disponíveis</span>
				<div>
					{data.sizes?.map((size, i) => (
						<span key={i} className={`product_size${i === 0 ? " size_focus" : ""}`} onClick={selectSize}>
							{size}
						</span>
					))}
				</div>
			</SProductSizes>
			<SProductColors id="product_colors_container">
				<span className="product_section_label">Cores disponíveis</span>
				<div>
					{data.colors?.map((color, i) => (
						<span
							key={i}
							className={`product_color${i === 0 ? " color_focus" : ""}`}
							style={{ backgroundColor: "" + color }}
							onClick={selectColor}
						></span>
					))}
				</div>
			</SProductColors>
			{showDesktopButtons ? (
				<SDesktopButtonsContainer ref={$desktopButton} id="product_desktop_buttons">
					<SBtnAddToCart type="button" id="btn_add_to_cart">
						<IconAddToCart />
						<span>Adicionar ao carrinho</span>
					</SBtnAddToCart>
					<SBtnBuy type="button" id="btn_buy">
						Comprar
					</SBtnBuy>
				</SDesktopButtonsContainer>
			) : (
				``
			)}
			<SCalculateShipping id="calculate_shipping_container">
				<span className="product_section_label">Calcule o frete</span>
				<form action="POST" onSubmit={handleCalculateShipping}>
					<input type="text" placeholder="Digite seu CEP" />
					<button type="submit">Calcular</button>
				</form>
			</SCalculateShipping>
		</SProductDetails>
	);
};

export default ProductDetails;
