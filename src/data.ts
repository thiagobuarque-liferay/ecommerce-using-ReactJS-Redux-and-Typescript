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
		name: "Camisa branca hollister",
		description:
			"This is a nice description about a product that is about to be sold.",
		old_price: 49.99,
		new_price: 29.99,
		images: [
			"brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
			"brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
			"brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
		],
		sizes: ["P", "M"],
		colors: ["#fff", "#000"],
	};
}

export function fetchData(): ISectionData[] {
	return [
		{
			section_title: "NOVIDADEEESSS!!!",
			products: [
				{
					id: 0,
					name: "Camisa branca hollister",
					old_price: 49.99,
					new_price: 29.99,
					image: "brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
				},
				{
					id: 1,
					name: "Camisa branca hollister",
					old_price: 49.99,
					new_price: 29.99,
					image: "brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
				},
				{
					id: 2,
					name: "Camisa branca hollister",
					old_price: 49.99,
					new_price: 29.99,
					image: "brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
				},
				{
					id: 3,
					name: "Camisa branca hollister",
					old_price: 49.99,
					new_price: 29.99,
					image: "brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
				},
				{
					id: 4,
					name: "Camisa branca hollister",
					old_price: 49.99,
					new_price: 29.99,
					image: "brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
				},
				{
					id: 5,
					name: "Camisa branca hollister",
					old_price: 49.99,
					new_price: 29.99,
					image: "brian-wangenheim-nWFGjXqWEBw-unsplash.jpg",
				},
			],
		},
	];
}
