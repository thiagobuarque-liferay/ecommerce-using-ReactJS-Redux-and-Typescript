import styled from "styled-components";

export const SProduct = styled.div`
	position: relative;

	width: 100vw;
	max-width: 520px;
	min-height: 500px;
	padding: 0 10px;

	margin: 0 auto;

	overflow-x: hidden;

	@media screen and (min-width: 800px) {
		display: grid;
		// pi -> Product images
		// pn -> Product name
		// pd -> Product details
		max-width: 1100px;
		grid-template-areas:
			"pi pn"
			"pi pd";

		grid-template-rows: 80px auto;
		grid-template-columns: 50% 50%;
		column-gap: 15px;
		justify-content: space-between;
	}

	h4#product_name {
		font-size: 20px;
		font-weight: 500;
		margin-bottom: 15px;

		@media screen and (min-width: 500px) {
			font-size: 24px;
		}

		@media screen and (min-width: 800px) {
			grid-area: pn;
			margin-top: 0;
		}
	}
`;

export const SProductImages = styled.div`
	width: 100%;
	max-width: 520px;
	margin: 0 auto;

	padding-bottom: 10px;

	overflow: hidden;

	position: relative;

	@media screen and (min-width: 800px) {
		grid-area: pi;
		max-width: 520px;
		margin: 0;
	}

	button#btn_left_carousel_product_images {
		padding: 12px;
		cursor: pointer;

		position: absolute;
		left: 0;
		top: calc(50% - 25px);

		z-index: 2;

		> svg {
			width: 24px;
		}
	}

	button#btn_right_carousel_product_images {
		padding: 12px;
		cursor: pointer;

		position: absolute;
		right: 0;
		top: calc(50% - 25px);

		z-index: 2;

		> svg {
			width: 24px;
		}
	}

	div {
		width: calc(300% - 0px);
		transition: transform 0.2s ease-out;

		display: grid;
		grid-template-columns: 33.33% 33.33% 33.33%;
		img {
			width: 100%;
			border-radius: 2px;
		}
	}
`;
