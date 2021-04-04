import React, { useEffect, useState, useRef } from "react";

//Components
import { ReactComponent as IconBack } from "../../media/icons/back-7.svg";
import { ReactComponent as IconNext } from "../../media/icons/next-10.svg";
import ProductDetails from "./ProductDetails";

// Styles
import "./_append_classes.css";

import { SProduct, SProductImages } from "./Product.styles";

// Functions
import { fetchProduct } from "../../data";

// Types
import { IProduct } from "../../data";

const Product: React.FC<IProduct> = () => {
	// Margin of error for browsers that round pixel values based on %.
	// It ended up in a small error of pixels like: 1019 of 1020 pixels in total
	const marginOfError = 10;

	const $imagesSection = useRef<HTMLDivElement>(null);
	const $imagesParent = useRef<HTMLDivElement>(null);
	const firstLoad = useRef(true);

	const [data, setData] = useState<IProduct | null>(null);
	const [currentImagesXScroll, setCurrentImagesXScroll] = useState(0);

	const slideLeft = (): void => {
		if ($imagesSection.current) {
			const newValue =
				$imagesSection.current.clientWidth + currentImagesXScroll;

			setCurrentImagesXScroll(newValue > 0 ? 0 : newValue);
		}
	};

	const slideRight = (): void => {
		if ($imagesSection.current && $imagesParent.current) {
			const newValue =
				currentImagesXScroll - $imagesSection.current.clientWidth;

			setCurrentImagesXScroll(
				Math.abs(newValue) >= $imagesParent.current.clientWidth - marginOfError
					? currentImagesXScroll
					: newValue
			);
		}
	};

	useEffect(() => {
		if (firstLoad.current)
			window.addEventListener("resize", () => setCurrentImagesXScroll(0));
	});

	if (!data) {
		setTimeout(() => setData(fetchProduct()), 1000);
		return <SProduct>Loading...</SProduct>;
	}

	return (
		<SProduct>
			<h4 id="product_name">{data.name}</h4>
			<SProductImages ref={$imagesSection}>
				<button
					id="btn_left_carousel_product_images"
					type="button"
					onClick={slideLeft}
				>
					<IconBack />
				</button>
				<button
					id="btn_right_carousel_product_images"
					type="button"
					onClick={slideRight}
				>
					<IconNext />
				</button>

				<div
					ref={$imagesParent}
					style={{ transform: `translateX(${currentImagesXScroll}px)` }}
				>
					{data.images.map((image, i) => (
						<img
							key={i}
							src={require("../../media/images/" + image).default}
							alt=""
						/>
					))}
				</div>
			</SProductImages>
			<ProductDetails data={data} />
			<button type="button" />
		</SProduct>
	);
};

export default Product;
