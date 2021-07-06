import React, { useEffect, useState, useRef } from "react";
import { Route, RouteComponentProps } from "react-router-dom";
import { useDispatch } from "react-redux";

import "./_append_classes.css";
import { SProduct, SProductDescription } from "./Product.styles";

import ProductDetails from "./ProductDetails";
import ProductImages from "./ProductImages";

import { fetchProduct, IProduct } from "../../data";
import { DuxCartProductAction } from "../../redux/cartReducer";

import LoadingContainer from "../LoadingContainer";
import { ANIMATION_DURATION } from "../../App";

interface ProductProps extends RouteComponentProps<any> {}

const Product: React.FC<ProductProps> = ({ match }) => {
	const descriptionContainer = useRef<HTMLDivElement>(null);
	const mobileBtnAddToCart = useRef<HTMLButtonElement>(null);
	const productContainer = useRef<HTMLDivElement>(null);

	const isFirstRender = useRef(true);
	const currentColor = useRef<string>("");
	const currentSize = useRef<string>("");

	const [productData, setProduct] = useState<IProduct | null>(null);
	const [showAddToCartMobile, setShowAddToCartMobile] = useState(window.innerWidth <= 520 ? true : false);
	const [unloadComponent, setUnloadComponent] = useState(false);

	const dispatchAddProductToCart = useDispatch();

	const setCurrentColor = (color: string) => {
		currentColor.current = color;
	};

	const setCurrentSize = (size: string) => {
		currentSize.current = size;
	};

	const addToCart = (): void => {
		if (!productData) return;

		let aux: DuxCartProductAction = {
			type: "@cart/ADD_PRODUCT",
			data: {
				productId: productData.id,
				name: productData.name,
				price: productData.new_price,
				quantity: 1,
				image: productData.images[0],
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

	const scrollPageToProduct = () => productContainer.current?.scrollIntoView();

	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false;
			if (!window.onresize) window.onresize = handleResize;
		}

		return () => {
			window.onresize = null;
		};
	}, [productData]);

	if (!match.params.productName && !isFirstRender.current && !unloadComponent && productContainer.current != null) {
		productContainer.current.classList.add("element_exit_animation");
		setTimeout(() => {
			setUnloadComponent(true);
			isFirstRender.current = true;
		}, ANIMATION_DURATION);
	} else if (!match.params.productName && (unloadComponent || !unloadComponent)) {
		if (productData) setProduct(null);
		return null;
	}

	if (match.params.productName !== undefined && unloadComponent) setUnloadComponent(false);

	if (
		!productData ||
		(match.params.productName !== undefined &&
			match.params.productName.toLowerCase().replaceAll("_", " ") !== productData.name.toLowerCase())
	) {
		let productName = match.params.productName.toLowerCase().replaceAll("_", " ");

		// The delay is just to wait to this component refer the new SProduct used
		// as the loading parent
		setTimeout(scrollPageToProduct, ANIMATION_DURATION / 2);
		setTimeout(() => {
			setProduct(fetchProduct(productName));
		}, ANIMATION_DURATION);
		currentColor.current = "";
		currentSize.current = "";
		return (
			<SProduct ref={productContainer} style={{ height: "100%" }}>
				<LoadingContainer />
			</SProduct>
		);
	} else if (productData && currentColor.current === "" && currentSize.current === "") {
		setCurrentColor(productData.colors[0].name);
		setCurrentSize(productData.sizes[0]);
	}

	return (
		<SProduct ref={productContainer}>
			{showAddToCartMobile ? (
				<button ref={mobileBtnAddToCart} onClick={addToCart} id="mobile_btn_add_to_cart" type="button">
					ADICIONAR AO CARRINHO
				</button>
			) : (
				``
			)}
			<h4 id="product_name">{productData.name}</h4>
			<ProductImages images={productData.images} />
			<Route
				path="/"
				render={(props: RouteComponentProps) => (
					<ProductDetails
						data={productData}
						addToCart={addToCart}
						setCurrentColor={setCurrentColor}
						setCurrentSize={setCurrentSize}
						{...props}
					/>
				)}
			/>

			<SProductDescription id="product_description_container">
				<button type="button" onClick={() => descriptionContainer.current?.classList.toggle("show_description")}>
					<span>Ver detalhes do produto</span>
					<span>+</span>
				</button>
				<div ref={descriptionContainer} id="product_description">
					<span className="product_section_label">Decrição</span>
					<p>{productData.description}</p>
				</div>
			</SProductDescription>
		</SProduct>
	);
};

export default Product;
