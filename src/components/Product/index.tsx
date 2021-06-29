import React, { useEffect, useState, useRef } from "react";

import ProductDetails from "./ProductDetails";
import ProductImages from "./ProductImages";

import { SProduct, SProductDescription } from "./Product.styles";

import "./_append_classes.css";

import { fetchProduct } from "../../data";

import { IProduct } from "../../data";
import { useDispatch } from "react-redux";
import { DuxCartProductAction } from "../../redux/cartReducer";
import { Route, RouteComponentProps } from "react-router-dom";

interface ProductProps extends RouteComponentProps<any> {}

const Product: React.FC<ProductProps> = ({ match }) => {
	const $description = useRef<HTMLDivElement>(null);
	const $mobileBtnAddToCart = useRef<HTMLButtonElement>(null);
	const firstLoad = useRef(true);

	const [product, setProduct] = useState<IProduct | null>(null);

	const [showAddToCartMobile, setShowAddToCartMobile] = useState(window.innerWidth <= 520 ? true : false);

	const currentColor = useRef<string>("");
	const currentSize = useRef<string>("");

	const dispatchAddProductToCart = useDispatch();

	const setCurrentColor = (color: string) => {
		currentColor.current = color;
	};

	const setCurrentSize = (size: string) => {
		currentSize.current = size;
	};

	const addToCart = (): void => {
		if (!product) return;

		let aux: DuxCartProductAction = {
			type: "@cart/ADD_PRODUCT",
			data: {
				productId: product.id,
				name: product.name,
				price: product.new_price,
				quantity: 1,
				image: product.images[0],
				color: currentColor.current,
				size: currentSize.current,
			},
		};
		dispatchAddProductToCart(aux);
	};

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

	if (!product || match.params.productName.toLowerCase() !== product.name.toLowerCase()) {
		let productName = match.params.productName.toString();
		console.log(productName);
		setTimeout(() => {
			setProduct(fetchProduct(productName));
		}, 1000);
		currentColor.current = "";
		currentSize.current = "";
		return <SProduct>Loading...</SProduct>;
	} else if (product && currentColor.current === "" && currentSize.current === "") {
		setCurrentColor(product.colors[0].name);
		setCurrentSize(product.sizes[0]);
	}

	return (
		<SProduct>
			{showAddToCartMobile ? (
				<button ref={$mobileBtnAddToCart} onClick={addToCart} id="mobile_btn_add_to_cart" type="button">
					ADICIONAR AO CARRINHO
				</button>
			) : (
				``
			)}
			<h4 id="product_name">{product.name}</h4>
			<ProductImages images={product.images} />
			<Route
				path="/p/:productName"
				render={(props: RouteComponentProps) => (
					<ProductDetails
						data={product}
						addToCart={addToCart}
						setCurrentColor={setCurrentColor}
						setCurrentSize={setCurrentSize}
						{...props}
					/>
				)}
			/>

			<SProductDescription id="product_description_container">
				<button type="button" onClick={() => $description.current?.classList.toggle("show_description")}>
					<span>Ver detalhes do produto</span>
					<span>+</span>
				</button>
				<div ref={$description} id="product_description">
					<span className="product_section_label">Decrição</span>
					<p>{product.description}</p>
				</div>
			</SProductDescription>
		</SProduct>
	);
};

export default Product;
