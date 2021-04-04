export interface IProduct {
	id: Number;
	name: String;
	description: String;
	old_price?: Number;
	new_price: Number;
	images: String[];
	sizes: String[];
	colors: String[];
}

export interface IProductCard {
	id: Number;
	name: String;
	old_price?: Number;
	new_price: Number;
	image: String;
}

export interface ISectionData {
	section_title: String;
	products: IProductCard[];
}

export function fetchProduct(): IProduct {
	return {
		id: 0,
		name:
			"Bermuda feminina preta e mais alguma coisa para eu testa o negocio aqui",
		description: "Bermuda 100% algodão, perfeita para usar",
		old_price: 49.99,
		new_price: 29.99,
		images: [
			"bermuda-jeans-12146927_foto1_frontal.jpg",
			"bermuda-jeans-12146927_foto2_costas.jpg",
			"bermuda-jeans-12146927_foto3_lateral.jpg",
		],
		sizes: ["P", "M"],
		colors: ["#000"],
	};
}

export function fetchData(): ISectionData[] {
	return [
		{
			section_title: "NOVIDADEEESSS!!!",
			products: [
				{
					id: 0,
					name: "Bermuda feminina preta",
					old_price: 49.99,
					new_price: 29.99,
					image: "bermuda-jeans-12146927_foto1_frontal.jpg",
				},
				{
					id: 1,
					name: "Bermuda feminina preta",
					old_price: 49.99,
					new_price: 29.99,
					image: "bermuda-jeans-12146927_foto1_frontal.jpg",
				},
				{
					id: 2,
					name: "Bermuda feminina preta",
					old_price: 49.99,
					new_price: 29.99,
					image: "bermuda-jeans-12146927_foto1_frontal.jpg",
				},
				{
					id: 3,
					name: "Bermuda feminina preta",
					old_price: 49.99,
					new_price: 29.99,
					image: "bermuda-jeans-12146927_foto1_frontal.jpg",
				},
				{
					id: 4,
					name: "Bermuda feminina preta",
					old_price: 49.99,
					new_price: 29.99,
					image: "bermuda-jeans-12146927_foto1_frontal.jpg",
				},
				{
					id: 5,
					name: "Bermuda feminina preta",
					old_price: 49.99,
					new_price: 29.99,
					image: "bermuda-jeans-12146927_foto1_frontal.jpg",
				},
			],
		},
	];
}
