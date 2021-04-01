// import * as React from 'react'
import React, { useState, useRef } from "react";

// Styles
import "./_append_classes.css";

import { SProduct, SproductImages, SProductDetails } from "./Product.styles";

// Functions
import { fetchProduct } from "../../data";

// Types
import { IProduct } from "../../data";

const Product: React.FC<IProduct> = () => {
	const $description = useRef<HTMLDivElement>(null);
	const [data, setData] = useState<IProduct | null>(null);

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

	if (!data) {
		setTimeout(() => setData(fetchProduct()), 1000);
		return <SProduct>Loading...</SProduct>;
	}

	return (
		<SProduct>
			<h4 id="product_name">Camiseta branca holister - coleção verão</h4>
			<SproductImages>
				{data.images.map((image, i) => (
					<img src={require("../../media/images/" + image).default} />
				))}
			</SproductImages>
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
					<span id="product_sizes_label">Tamanhos disponíveis</span>
					<div>
						{data.sizes?.map((size, i) => (
							<span
								key={i}
								className={`product_size${i == 0 ? " size_focus" : ""}`}
								onClick={selectSize}
							>
								{size}
							</span>
						))}
					</div>
				</div>
				<div id="product_colors_container">
					<span id="product_colors_label">Cores disponíveis</span>
					<div>
						{data.colors?.map((color, i) => (
							<span
								key={i}
								className={`product_color${i == 0 ? " color_focus" : ""}`}
								style={{ backgroundColor: "" + color }}
								onClick={selectColor}
							></span>
						))}
					</div>
				</div>
				<div id="calculate_shipping_container">
					<span id="product_shipping_label">Calcule o frete</span>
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
						<p>{data.description}</p>
					</div>
				</div>
			</SProductDetails>
		</SProduct>
	);
};

export default Product;
