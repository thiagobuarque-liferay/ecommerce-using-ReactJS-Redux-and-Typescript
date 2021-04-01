import styled from "styled-components";

export const SProduct = styled.div`
	position: relative;

	width: 100vw;
	min-height: 500px;
	padding: 0 10px;

	overflow-x: hidden;

	h4#product_name {
		font-size: 20px;
		font-weight: 500;
		margin-bottom: 15px;
	}
`;

export const SproductImages = styled.div`
	width: 100%;

	padding-bottom: 12px;

	overflow-x: scroll;

	display: flex;
	align-items: center;
	align-content: flex-start;

	img {
		max-width: calc(100vw - 20px);
		margin: 0 10px;

		border-radius: 2px;

		&:nth-child(1) {
			margin-left: 0;
		}
	}
`;

export const SProductDetails = styled.div`
    width: 100%;

    div#product_price_container{
        display: flex;
        flex-direction: column;

        text-align: left;

        span#product_old_price{
            font-size 18px;
            text-decoration: line-through;
        }

        span#product_new_price{
            font-size 28px;
            color: var(--highlight-color);
            margin-top: 4px;
        }
    }

    div#product_sizes_container{
        width: 100%;
        margin-top: 20px;

        span#product_sizes_label{
            font-size: 18px;
        }

        > div{
            display: flex;
            align-items: center;

            margin-top: 15px;

            .product_size{
                width: 32px;
                height: 32px;

                background: #E8E8E8;

                padding: 6px;
                
                border-radius: 5px;

                text-align: center;

                margin-right: 4px;

                font-weight: bold;

            }
        }        
    }

    div#product_colors_container{
        width: 100%;
        margin-top: 20px;

        span#product_colors_label{
            font-size: 18px;
        }

        > div{
            display: flex;
            align-items: center;

            margin-top: 10px;

            .product_color{
                width: 32px;
                height: 32px;

                padding: 6px;
                
                border-radius: 5px;

                margin-right: 4px;
            }
        }        
    }

    div#calculate_shipping_container{
        width: 100%;

        margin-top: 20px;

        span#{
            font-size: 18px;
        }

        form{
            margin-top: 10px;

            input{
                border: 1px solid #909090;
                width: 150px;

                padding: 6px;

                border-radius: 5px;

                font-size: 14px;
                font-weight: 500;
            }

            button{
                margin-left: 10px;
                padding: 7px 12px;
                font-size: 14px;

                border-radius: 5px;

                background: var(--highlight-color);
                color: #fff;
                font-weight: 600;
            }
        }
    }

    div#product_description_container{
        width 100%;

        margin-top: 20px;

        > button{
            display: flex;
            align-items: center;
            justify-content: space-between;

            width: 100%;
            padding: 4px 8px;

            background: #E8E8E8;

            border-radius: 3px;

            span{
                font-size: 14px;
                font-weight: 500;
                color: #000;
            }

            // '+' symbol
            span:nth-child(2){
                font-size: 18px;
            }
        }

        > div {
            height: 0;
            transition: height 0.3s ease-in;

            overflow: hidden;

            p{  
                font-size: 14px;
            }
        }
    }
`;
