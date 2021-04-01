import React from "react";
import { Link } from "react-router-dom";

// Styled components
import { SProductCard } from "./product_card.styles";

// Types
import { IProductCard } from "../../data";

const ProductCard: React.FC<IProductCard> = ({
	id,
	name,
	old_price,
	new_price,
	image,
}) => {
	return (
		<SProductCard>
			<Link to="/p/product">
				<div
					className="product_card__image"
					style={{
						backgroundImage: `url('${
							require("../../media/images/" + image).default
						}')`,
					}}
				></div>
			</Link>
			<div className="product_card__details_container">
				<Link to="/p/product">
					<p>{name}</p>
				</Link>
				<div>
					{old_price ? (
						<span className="product_card__old_price">R$ {old_price}</span>
					) : (
						``
					)}
					<span className="product_card__new_price">R$ {new_price}</span>
				</div>
			</div>
		</SProductCard>
	);
};

export default ProductCard;
