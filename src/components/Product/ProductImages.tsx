import React, { useEffect, useRef, useState } from "react";

import { ReactComponent as IconBack } from "../../media/icons/back-7.svg";
import { ReactComponent as IconNext } from "../../media/icons/next-10.svg";

import { SProductImages } from "./Product.styles";

interface props {
	images: String[];
}

const ProductImages: React.FC<props> = ({ images }) => {
	// Margin of error for browsers that round pixel values based on %.
	// It ended up in a small error of pixels like: 1019 of 1020 pixels in total
	const marginOfError = 10;

	const $imagesSection = useRef<HTMLDivElement>(null);
	const $imagesParent = useRef<HTMLDivElement>(null);
	const [currentImagesXScroll, setCurrentImagesXScroll] = useState(0);

	const userCurrentInnerWidth = useRef(window.innerWidth);

	const firstLoad = useRef(true);

	const slideCarouselLeft = (): void => {
		if ($imagesSection.current) {
			const newValue = $imagesSection.current.clientWidth + currentImagesXScroll;

			setCurrentImagesXScroll(newValue > 0 ? 0 : newValue);
		}
	};

	const slideCarouselRight = (): void => {
		if ($imagesSection.current && $imagesParent.current) {
			const newValue = currentImagesXScroll - $imagesSection.current.clientWidth;

			setCurrentImagesXScroll(
				Math.abs(newValue) >= $imagesParent.current.clientWidth - marginOfError ? currentImagesXScroll : newValue,
			);
		}
	};

	useEffect(() => {
		if (firstLoad.current) {
			firstLoad.current = false;
			window.addEventListener("resize", () => {
				if (window.innerWidth !== userCurrentInnerWidth.current) setCurrentImagesXScroll(0);
			});
		}
	});

	return (
		<SProductImages ref={$imagesSection}>
			<button id="btn_left_carousel_product_images" type="button" onClick={slideCarouselLeft}>
				<IconBack />
			</button>
			<button id="btn_right_carousel_product_images" type="button" onClick={slideCarouselRight}>
				<IconNext />
			</button>

			<div ref={$imagesParent} style={{ transform: `translateX(${currentImagesXScroll}px)` }}>
				{images.map((image, i) => (
					<img key={i} src={require("../../media/images/" + image).default} alt="" />
				))}
			</div>
		</SProductImages>
	);
};

export default ProductImages;
