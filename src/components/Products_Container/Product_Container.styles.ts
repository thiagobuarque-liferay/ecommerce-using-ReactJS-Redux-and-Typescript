import styled from "styled-components";

export const SProductsContainer = styled.div`
	width: 100%;

	@media screen and (min-width: 800px) {
		max-width: 950px !important;
		padding: 0;
	}
	@media screen and (min-width: 1220px) {
		max-width: 1200px !important;
		padding: 0;
	}

	@media screen and (min-width: 1400px) {
		max-width: 1300px !important;
		padding: 0;
	}

	div.products_section__content {
		display: flex;
		flex-direction: column;
		align-items: center;
		// grid-template-columns: auto;
		// justify-content: center;
		// row-gap: 50px;

		@media screen and (min-width: 660px) {
			display: grid;
			row-gap: 50px;
			justify-content: center;
			grid-template-columns: auto auto;
			column-gap: 50px;
		}

		@media screen and (min-width: 960px) {
			grid-template-columns: auto auto auto;
			justify-content: space-between;
			column-gap: 30px;
		}

		@media screen and (min-width: 1400px) {
			grid-template-columns: auto auto auto auto;
		}
	}
	.products_section__title {
		font-size: 24px;
		color: #000;
		font-weight: 600;
	}
`;
