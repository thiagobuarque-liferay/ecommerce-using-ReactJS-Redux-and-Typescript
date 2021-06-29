import { reducerActionBase as GenericReducerAction } from "./index";

export type CartProduct = {
	productId: number;
	name: string;
	price: number;
	quantity: number;
	image: string;
	color: string;
	size: string;
};

export type DuxCartProductAction = GenericReducerAction & {
	data: CartProduct;
};

export type CartProductsState = {
	products: CartProduct[];
};

const initialState: CartProductsState = {
	products: [],
};

const getProductCartId = (productId: number, state: CartProductsState) => {
	let id = -1;
	state.products.forEach((product, i) => {
		if (product.productId === productId) id = i;
	});
	return id;
};

const CartReducer = (state: CartProductsState = initialState, action: DuxCartProductAction) => {
	try {
		let productCartId = getProductCartId(action.data.productId, state);

		switch (action.type) {
			case "@cart/ADD_PRODUCT":
				let aux = [...state.products];
				if (productCartId === -1) aux.push(action.data);
				else {
					aux[productCartId] = action.data;
					aux[productCartId].quantity = state.products[productCartId].quantity + 1;
				}
				return { ...state, products: [...aux] };

			case "@cart/REMOVE_PRODUCT":
				state.products.splice(productCartId, 1);
				return { ...state, products: [...state.products] };

			case "@cart/DECREASE_PRODUCT_QUANTITY":
				state.products[productCartId].quantity -= 1;
				if (state.products[productCartId].quantity === 0) {
					state.products.splice(productCartId, 1);
				}
				return { ...state, products: [...state.products] };

			case "@cart/INCREASE_PRODUCT_QUANTITY":
				state.products[productCartId].quantity += 1;
				return { ...state, products: [...state.products] };
			default:
				return state;
		}
	} catch (err) {}
	return state;
};

export default CartReducer;
