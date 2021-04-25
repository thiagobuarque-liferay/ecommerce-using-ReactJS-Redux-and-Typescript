import React from "react";

import { ReactComponent as MinusIcon } from "../../media/icons/minus.svg";
import { ReactComponent as PlusIcon } from "../../media/icons/plus.svg";
import { SCartItem, SCartItemQuantityForm, SCartItemDetails, SCartItemData } from "./CartItem.styles";

interface props {
	name: String;
	image: String;
	price: Number;
	size: String;
	color: String;
	quantity: Number;
}

const CartItem: React.FC<props> = ({ name, image, price, size, color, quantity }) => {
	return (
		<SCartItem>
			<div className="cart_item_image">
				<img src={require(`../../media/images/${image}`).default} alt={"" + name} />
			</div>
			<SCartItemData className="cart_item_data">
				<p className="cart_item_name">{name}</p>
				<span className="cart_item_price">R$ {price}</span>
				<SCartItemDetails className="cart_item_details">
					<span className="cart_item_details__size">TAMANHO: {size}</span>
					<span className="cart_item_details__color">COR: {color}</span>
				</SCartItemDetails>
				<span className="cart_item_quantity_label">Quantidade</span>
				<SCartItemQuantityForm action="" method="post">
					<button type="submit" className="btn_decrease_cart_item_quantity">
						<MinusIcon />
					</button>
					<input type="text" name="quantity" id="inQuantity" defaultValue={"" + quantity} />
					<button type="submit" className="btn_increase_cart_item_quantity">
						<PlusIcon />
					</button>
				</SCartItemQuantityForm>
			</SCartItemData>
		</SCartItem>
	);
};

export default CartItem;
