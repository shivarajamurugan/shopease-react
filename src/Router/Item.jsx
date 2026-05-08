import React, { Fragment, useState } from 'react'
import dataFile from "./Data.json"
import { useNavigate } from 'react-router-dom';
const Item = () => {


    let [state, setState] = useState(dataFile)

    console.log(state);


    let navigate = useNavigate()

    // let handleClick=()=>{
    //     navigate("/cart")
    // }


    let handleClick = (item) => {
        let cart = JSON.parse(localStorage.getItem("cart")) || []

        let existingIndex = cart.findIndex((p) => p.id === item.id)

        if (existingIndex !== -1) {
            cart[existingIndex] = {
                ...cart[existingIndex],
                quantity: cart[existingIndex].quantity + 1
            }
        } else {
            cart.push({ ...item, quantity: 1 })
        }

        localStorage.setItem("cart", JSON.stringify(cart))

        navigate("/cart")
    }

    return (
        <div className='items'>
            {
                state.products.map((data, index) => {
                    return (
                        <div className='item' key={index}>
                            <img src={data.images?.[0]} alt="" />
                                <h3>{data.title}</h3>

    <p>₹ {data.price}</p>

                            <button onClick={() => handleClick({ ...data, id: index })}>
                                Add To Cart
                            </button>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Item