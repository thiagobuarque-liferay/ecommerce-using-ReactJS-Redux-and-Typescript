import React from "react";
import { RouteComponentProps, Route, Switch } from "react-router-dom";

import { ReactComponent as DeliveryIcon } from "../../media/icons/003-delivery.svg";
import { ReactComponent as ChequeIcon } from "../../media/icons/042-cheque.svg";

import {
	CheckoutContainer,
	CheckoutHeader,
	CheckoutHeaderDot,
	OrderDetails,
	OrderProducts,
	GlobalStyle,
} from "./checkout.styles";

import CartItem from "../../components/Cart/CartItem";
import Address from "./Address";
import Payment from "./Payment";

interface props extends RouteComponentProps<any> {}

const Checkout: React.FC<props> = ({ history }) => {
	if (history.location.pathname !== "/checkout/address" && history.location.pathname !== "/checkout/payment") {
		history.push("/error-404");
	}

	return (
		<CheckoutContainer className="container" id="checkout_page_container">
			<CheckoutHeader>
				<span id="checkout__header_line"></span>
				<CheckoutHeaderDot id="checkout__header_dot_address">
					<span>Endereço de entrega</span>
					<div className="checkout__header_dot active_checkout_dot">
						<DeliveryIcon />
					</div>
				</CheckoutHeaderDot>
				<CheckoutHeaderDot id="checkout__header_dot_payment">
					<span>Pagamento</span>
					<div
						className={`checkout__header_dot ${
							history.location.pathname === "/checkout/payment" ? " active_checkout_dot" : ""
						}`}
					>
						<ChequeIcon />
					</div>
				</CheckoutHeaderDot>
			</CheckoutHeader>
			<Switch>
				<Route path="/checkout/address" render={Address} />
				<Route path="/checkout/payment" render={Payment} />
			</Switch>

			<OrderDetails>
				<div id="order_details_header">
					<span id="checkout__total_label">Total</span>
					<span id="checkout__total_value">R$ 59,98</span>
				</div>
				<span className="normal_span" id="buying_message">
					Você está comprando:
				</span>
				<OrderProducts>
					{/* <CartItem
						productId={1}
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/>
					<CartItem
						productId={2}
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/>
					<CartItem
						productId={3}
						name="Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui"
						image="bermuda-jeans-12146927_foto1_frontal.jpg"
						price={29.99}
						size="P"
						color="PRETO"
						quantity={2}
					/> */}
				</OrderProducts>
			</OrderDetails>
			<GlobalStyle />
		</CheckoutContainer>
	);
};

export default Checkout;
