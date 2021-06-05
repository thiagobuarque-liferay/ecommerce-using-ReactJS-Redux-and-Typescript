import React, { useEffect, useRef, useState } from "react";
import { RouteComponentProps } from "react-router-dom";

import { ReactComponent as CartIcon } from "../../media/icons/044-shopping cart.svg";
import { ReactComponent as NextIcon } from "../../media/icons/cancel-1.svg";
import ScrollBar from "../ScrollBar";
import CartItem from "./CartItem";

import "./_append_classes.css";
import { SCart, SCartHeader, SCartBody, SCartFooter } from "./Cart.styles";

interface props extends RouteComponentProps<any> {}

const Cart: React.FC<props> = ({ history }) => {
	const $cart = useRef<HTMLDivElement>(null);
	const $cartBody = useRef<HTMLDivElement>(null);
	const $cartBodyContent = useRef<HTMLDivElement>(null);

	const [firstLoadComplete, setFirstLoadComplete] = useState(false);

	const hideCart = (): void => {
		$cart.current?.classList.add("hide_cart");
		document.body.style.overflowY = "scroll";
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
					<CartItem
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/>
					<CartItem
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/>
					<CartItem
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/>
					<CartItem
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/>
					<CartItem
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/>
				</div>
			</SCartBody>
			<SCartFooter id="cart_footer">
				<div id="cart_total_price">
					<span>TOTAL: R$ 29,99</span>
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
