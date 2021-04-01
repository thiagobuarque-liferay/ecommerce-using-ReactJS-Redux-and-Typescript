// Components
import ProductCard from "../Product_Card";

// Styled components
import { SProductsContainer } from "./Product_Container.styles";

// Types
import { ISectionData } from "../../data";

const ProductsContainer: React.FC<ISectionData> = ({
	section_title,
	products,
}) => {
	return (
		<SProductsContainer className="container">
			<h4 className="products_section__title">{section_title}</h4>
			<div className="products_section__content">
				{products.map((product, i) => {
					return (
						<ProductCard
							key={i}
							id={product.id}
							name={product.name}
							old_price={product.old_price}
							new_price={product.new_price}
							image={product.image}
						/>
					);
				})}
			</div>
		</SProductsContainer>
	);
};

export default ProductsContainer;
