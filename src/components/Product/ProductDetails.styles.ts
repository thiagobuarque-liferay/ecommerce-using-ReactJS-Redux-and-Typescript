import styled from "styled-components";

export const SProductDetails = styled.div`
    width: 100%;

    @media screen and (min-width: 800px){
        grid-area: pd;
    }

    .product_section_label{
        font-size: 18px;

        @media screen and (min-width: 500px){
            font-size: 20px;
        }
    }

    div#product_price_container{
        margin-top: 10px;
        display: flex;
        flex-direction: column;

        text-align: left;

        span#product_old_price{
            font-size 18px;
            text-decoration: line-through;

            @media screen and (min-width: 500px){
                font-size: 20px;
            }
        }

        span#product_new_price{
            font-size 28px;
            color: var(--highlight-color);
            margin-top: 4px;

            @media screen and (min-width: 500px){
                font-size: 32px;
            }
        }
    }

    div#product_sizes_container{
        width: 100%;
        margin-top: 20px;

        > div{
            display: flex;
            align-items: center;

            margin-top: 15px;

            .product_size{
                width: 32px;
                height: 32px;

                background: #E8E8E8;

                margin-right: 4px;
                padding: 6px;
                border-radius: 5px;

                text-align: center;
                font-weight: bold;

                cursor: pointer;
            }
        }        
    }

    div#product_colors_container{
        width: 100%;
        margin-top: 20px;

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

                cursor: pointer;
            }
        }        
    }

    div#calculate_shipping_container{
        width: 100%;

        margin-top: 20px;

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

                cursor: pointer;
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
            margin-bottom: 10px;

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
