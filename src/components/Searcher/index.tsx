import * as React from "react";
import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { RouteComponentProps } from "react-router-dom";

import { IconSearch, SSearcher, SSearcherContainer, SSearchSuggestions } from "./Searcher.styles";

import "./append_classes.css";
import { scrollPageToTop } from "../../App";

interface props extends RouteComponentProps<any> {}

interface RouteParams {
	category: string | undefined;
	value: string | undefined;
}

const Searcher: React.FC<props> = ({ history }) => {
	const { category, value } = useParams<RouteParams>();
	const $searcher_suggestions = useRef<HTMLDivElement>(null);
	const $input_searcher = useRef<HTMLInputElement>(null);

	const hideShowSearchSuggestions = (): void => {
		if (
			$input_searcher.current?.value.length === 0 &&
			$searcher_suggestions.current?.classList.contains("hide_searcher_suggestions")
		)
			$searcher_suggestions.current?.classList.remove("hide_searcher_suggestions");
		else if ($input_searcher.current?.value && $input_searcher.current.value.length > 0)
			$searcher_suggestions.current?.classList.add("hide_searcher_suggestions");
	};

	const handleSearch = (): void => {
		if ($input_searcher.current && $input_searcher.current?.value.length !== 0)
			history.push(`/s/${$input_searcher.current.value}`);
		else alert("Preencha o campo");
	};

	const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
		e.preventDefault();
		handleSearch();
	};

	useEffect(() => {
		if (category && $input_searcher.current) {
			$searcher_suggestions.current?.classList.add("hide_searcher_suggestions");
			$input_searcher.current.value = "" + value;
		}
	});

	scrollPageToTop();

	return (
		<SSearcherContainer>
			<SSearcher onSubmit={handleFormSubmit}>
				<input
					ref={$input_searcher}
					type="text"
					placeholder="Digite o que procura"
					onChange={hideShowSearchSuggestions}
					onFocus={hideShowSearchSuggestions}
				></input>
				<button id="btn_search_product" type="button" onClick={handleSearch}>
					<IconSearch className="icon" />
				</button>
			</SSearcher>
			<SSearchSuggestions ref={$searcher_suggestions} id="searcher_suggestions" className="hide_searcher_suggestions">
				<Link to="/s/some_product">Feminino</Link>
				<Link to="/s/some_product">Masculino</Link>
				<Link to="/s/some_product">Shorts</Link>
				<Link to="/s/some_product">Bikinis</Link>
				<Link to="/s/some_product">Acessórios</Link>
			</SSearchSuggestions>
		</SSearcherContainer>
	);
};

export default Searcher;
