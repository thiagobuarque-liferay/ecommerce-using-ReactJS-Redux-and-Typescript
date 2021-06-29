import React, { useEffect, useRef, useState } from "react";
import { RouteComponentProps } from "react-router-dom";
import { useSelector, shallowEqual, useDispatch } from "react-redux";

import { ReactComponent as CartIcon } from "../../media/icons/044-shopping cart.svg";
import { ReactComponent as NextIcon } from "../../media/icons/cancel-1.svg";
import ScrollBar from "../ScrollBar";
import CartItem from "./CartItem";

import "./_append_classes.css";
import { SCart, SCartHeader, SCartBody, SCartFooter } from "./Cart.styles";

import { CartProduct, CartProductsState, DuxCartProductAction } from "../../redux/cartReducer";

interface props extends RouteComponentProps<any> {}

const Cart: React.FC<props> = ({ history }) => {
	const $cart = useRef<HTMLDivElement>(null);
	const $cartBody = useRef<HTMLDivElement>(null);
	const $cartBodyContent = useRef<HTMLDivElement>(null);

	const [firstLoadComplete, setFirstLoadComplete] = useState(false);

	const cartProducts = useSelector<CartProductsState, CartProductsState["products"]>(
		(state: CartProductsState) => state.products,
	);

	const dispatchCart = useDispatch();

	const hideCart = (): void => {
		$cart.current?.classList.add("hide_cart");
		document.body.style.overflowY = "scroll";
	};

	const getCartProduct = (productId: number): CartProduct | null => {
		let auxProduct = null;
		cartProducts.forEach((product) => {
			if (product.productId === productId) auxProduct = product;
		});
		return auxProduct;
	};

	const increaseProductQuantity = (productId: number): void => {
		let productToIncrease = getCartProduct(productId);
		if (productToIncrease === null) return;

		let auxAction: DuxCartProductAction = {
			type: "@cart/INCREASE_PRODUCT_QUANTITY",
			data: productToIncrease,
		};
		dispatchCart(auxAction);
	};

	const decreaseProductQuantity = (productId: number): void => {
		let productToIncrease = getCartProduct(productId);
		if (productToIncrease === null) return;

		let auxAction: DuxCartProductAction = {
			type: "@cart/DECREASE_PRODUCT_QUANTITY",
			data: productToIncrease,
		};
		dispatchCart(auxAction);
	};

	const handleClickBtnCheckout = (e: any) => {
		e.preventDefault();
		history.push("/checkout/address");
	};

	useEffect(() => {
		if (!firstLoadComplete) setFirstLoadComplete(true);
	}, [firstLoadComplete, setFirstLoadComplete]);

	return (
		<SCart ref={$cart} className="hide_cart" id="cart">
			<SCartHeader id="cart_header">
				<button type="button" id="btn_close_cart" onClick={hideCart}>
					<NextIcon id="cart__close_icon" />
				</button>

				<CartIcon id="cart__cart_icon" />
				<span>Carrinho</span>
			</SCartHeader>
			<SCartBody ref={$cartBody} id="cart_body">
				{firstLoadComplete && $cartBody.current && $cartBodyContent.current ? (
					<ScrollBar parent={$cartBody.current} contentContainer={$cartBodyContent.current} />
				) : (
					``
				)}
				<div ref={$cartBodyContent} id="cart_body_content">
					{cartProducts.map((product, i) => (
						<CartItem
							key={i}
							productId={product.productId}
							name={product.name}
							image={product.image}
							price={product.price}
							size={product.size}
							color={product.color}
							quantity={product.quantity}
							increaseProductQuantity={increaseProductQuantity}
							decreaseProductQuantity={decreaseProductQuantity}
						/>
					))}
				</div>
			</SCartBody>
			<SCartFooter id="cart_footer">
				<div id="cart_total_price">
					<span>TOTAL: R$ ${cartProducts.reduce((sum, curr) => sum + curr.price * curr.quantity, 0).toFixed(2)}</span>
				</div>
				<form action="" method="post">
					<button type="submit" id="btn_close_order" onClick={handleClickBtnCheckout}>
						FECHAR PEDIDO
					</button>
				</form>
			</SCartFooter>
		</SCart>
	);
};

export default Cart;
