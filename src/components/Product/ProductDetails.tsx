import React, { useRef } from "react";

import { SProductDetails } from "./ProductDetails.styles";

// Types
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
	const $description = useRef<HTMLDivElement>(null);

	return (
		<SProductDetails>
			<div id="product_price_container">
				{data.old_price ? (
					<span id="product_old_price">R$ {data.old_price}</span>
				) : (
					``
				)}
				<span id="product_new_price">R$ {data.new_price}</span>
			</div>
			<div id="product_sizes_container">
				<span className="product_section_label">Tamanhos disponíveis</span>
				<div>
					{data.sizes?.map((size, i) => (
						<span
							key={i}
							className={`product_size${i === 0 ? " size_focus" : ""}`}
							onClick={selectSize}
						>
							{size}
						</span>
					))}
				</div>
			</div>
			<div id="product_colors_container">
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
			</div>
			<div id="calculate_shipping_container">
				<span className="product_section_label">Calcule o frete</span>
				<form action="POST">
					<input type="text" placeholder="Digite seu CEP" />
					<button type="submit">Calcular</button>
				</form>
			</div>
			<div id="product_description_container">
				<button
					type="button"
					onClick={() =>
						$description.current?.classList.toggle("show_description")
					}
				>
					<span>Ver detalhes do produto</span>
					<span>+</span>
				</button>
				<div ref={$description} id="product_description">
					<span className="product_section_label">Decrição</span>
					<p>{data.description}</p>
				</div>
			</div>
		</SProductDetails>
	);
};

export default ProductDetails;
