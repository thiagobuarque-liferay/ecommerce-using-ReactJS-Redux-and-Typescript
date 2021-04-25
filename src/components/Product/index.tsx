import React, { useEffect, useState, useRef } from "react";

import ProductDetails from "./ProductDetails";
import ProductImages from "./ProductImages";

import { SProduct, SProductDescription } from "./Product.styles";

import "./_append_classes.css";

import { fetchProduct } from "../../data";

import { IProduct } from "../../data";

const Product: React.FC<IProduct> = () => {
	const $description = useRef<HTMLDivElement>(null);
	const $mobileBtnAddToCart = useRef<HTMLButtonElement>(null);
	const firstLoad = useRef(true);

	const [data, setData] = useState<IProduct | null>(null);

	const [showAddToCartMobile, setShowAddToCartMobile] = useState(window.innerWidth <= 520 ? true : false);

	const handleResize = (): void => {
		if (window.innerWidth <= 520) setShowAddToCartMobile(true);
		else setShowAddToCartMobile(false);
	};

	useEffect(() => {
		if (firstLoad.current) {
			firstLoad.current = false;
			window.addEventListener("resize", handleResize);
		}
	});

	if (!data) {
		setTimeout(() => setData(fetchProduct()), 1000);
		return <SProduct>Loading...</SProduct>;
	}

	return (
		<SProduct>
			{showAddToCartMobile ? (
				<button ref={$mobileBtnAddToCart} id="mobile_btn_add_to_cart" type="button">
					ADICIONAR AO CARRINHO
				</button>
			) : (
				``
			)}
			<h4 id="product_name">{data.name}</h4>
			<ProductImages images={data.images} />
			<ProductDetails data={data} />
			<SProductDescription id="product_description_container">
				<button type="button" onClick={() => $description.current?.classList.toggle("show_description")}>
					<span>Ver detalhes do produto</span>
					<span>+</span>
				</button>
				<div ref={$description} id="product_description">
					<span className="product_section_label">Decrição</span>
					<p>{data.description}</p>
				</div>
			</SProductDescription>
		</SProduct>
	);
};

export default Product;
