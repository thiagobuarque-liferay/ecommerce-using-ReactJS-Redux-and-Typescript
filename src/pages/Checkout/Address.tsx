import React from "react";
import { RouteComponentProps } from "react-router-dom";

import { LeftContainer, FormAddress, AddressDetailsContainer } from "./checkout.styles";

interface props extends RouteComponentProps<any> {}

const Address: React.FC<props> = ({ history }) => {
	return (
		<LeftContainer id="address_container">
			<FormAddress action="POST" id="form_address" onSubmit={(e) => e.preventDefault()}>
				<span className="instruction_message">Vamos começar com seu endereço.</span>
				<span className="instruction_message">Digite abaixo o seu CEP e clique em buscar.</span>

				<div className="form_item">
					<span className="form_item_name">
						CEP <span className="required_item">*</span>
					</span>
					<input type="number" name="inCEP" id="input_cep" />
					<button type="submit" id="btn_submit_cep">
						Buscar
					</button>
				</div>
			</FormAddress>

			<AddressDetailsContainer>
				<div className="form_item info_address_item" id="form_item_address">
					<span className="form_item_name">
						Endereço <span className="required_item">*</span>
					</span>
					<input type="text" id="input_address" readOnly />
				</div>
				<div className="form_item info_address_item" id="form_item_state">
					<span className="form_item_name">
						Estado <span className="required_item">*</span>
					</span>
					<input type="text" id="input_state" readOnly />
				</div>

				<div className="form_item info_address_item" id="form_item_city">
					<span className="form_item_name">
						Cidade <span className="required_item">*</span>
					</span>
					<input type="text" id="input_city" readOnly />
				</div>
				<div className="form_item info_address_item" id="form_item_house_number">
					<span className="form_item_name">
						Número <span className="required_item">*</span>
					</span>
					<input type="text" id="input_house_number" readOnly />
				</div>
				<div className="form_item info_address_item" id="form_item_house_number_complement">
					<span className="form_item_name">Complemento</span>
					<input type="text" id="input_house_number_complement" />
				</div>
			</AddressDetailsContainer>

			<span className="required_items_message">
				<span className="required_item">*</span> Obrigatório
			</span>
			<button
				className="left_container_next_button"
				onClick={(e) => {
					e.preventDefault();
					history.push("/checkout/payment");
				}}
			>
				Continuar
			</button>
		</LeftContainer>
	);
};

export default Address;
