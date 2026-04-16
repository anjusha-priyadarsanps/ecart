import React, { useEffect, useState } from 'react'
import { FaHeartCirclePlus } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { addToTheWishlist } from '../redux/slices/wishlistSlice';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';




function View() {
    const {id}=useParams()
    // console.log(id);
    const [product,setProduct]=useState({})
    // console.log(product);
    const wishlist=useSelector(state=>state.wishlist)
    const cart=useSelector(state=>state.cart)

    const dispatch=useDispatch()
    
    useEffect(() => {

        if(localStorage.getItem("allproducts")){
            let products=JSON.parse(localStorage.getItem("allproducts"))
           setProduct( products.find(item=>item.id==id))
        }
     
    }, [])

    const handleAddToWishlist=()=>{

        const existingProduct=wishlist.find(pro=>pro.id==product.id)

        if(existingProduct){
            alert("Product already in your wishlist")
        }
        else{
            dispatch(addToTheWishlist(product)) //{typeL'wishlist/addtowishlist',payload:product}
        }
 }
 const handleCart=()=>{

    const existingProduct=cart.find(pro=>pro.id==product.id)
    if(existingProduct){
        dispatch(addToCart(product))
        alert("Product Quantity incremented")
    }
    else{
        dispatch(addToCart(product))
    }

 }
    
    
    return (
        <div className='row p-5'>
            <div className="col-lg-6 text-center">
                <img src={product?.thumbnail}/>
            </div>
            <div className="col-lg-6">
                <h2 className='text-primary'>{product?.title}</h2>
                <h3 className='text-danger'>{product?.price}</h3>
                <p className='fs-5'>{product?.description}</p>
                <div className="d-flex align-items-center justify-content-between  mt-5">
                    <button className='btn fs-3'>
                        <FaHeartCirclePlus onClick={handleAddToWishlist} style={{ color: '#4b0000' }} />
                    </button>
                    <button onClick={handleCart} className='btn fs-3'>
                        <FaCartPlus style={{ color: 'green' }} />

                    </button>
                </div>
            </div>

        </div>
    )
}

export default View