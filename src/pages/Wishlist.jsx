import React from 'react'
import { FaHeartCircleXmark } from "react-icons/fa6"; import { FaCartPlus } from "react-icons/fa";
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { removeWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

function Wishlist() {
    const dispatch=useDispatch()
    const wishlist = useSelector(state => state.wishlist)
        const cart = useSelector(state => state.cart)

 const handleCart=(product)=>{

    const existingProduct=cart.find(pro=>pro.id==product.id)
    if(existingProduct){
        dispatch(addToCart(product))
        alert("Product Quantity incremented")
        dispatch(removeWishlist(product.id))
    }
    else{
        dispatch(addToCart(product))
        dispatch(removeWishlist(product.id))

    }

 }
    return (
        <>
            <h3 className='text-danger fw-bold mt-3  text-center'>Wish List</h3>
            {
                wishlist?.length > 0
                    ?
                     <div className="row m-5">
                      {
                        wishlist?.map(pro=>(
                              <div className="col-lg-4">
                            {/* card */}
                            <Card style={{ width: '18rem' }}>
                                <Card.Img variant="top" src={pro?.thumbnail} />
                                <Card.Body>
                                    <Card.Title className='text-primary fw-bold text-center fs-4'>{pro?.title.slice(0,13)}...</Card.Title>

                                </Card.Body>
                                <div className="d-flex align-items-center justify-content-between  ">
                                    <button className='btn fs-3'>
                                        <FaHeartCircleXmark onClick={()=>dispatch(removeWishlist(pro?.id))} style={{ color: '#4b0000' }} />
                                    </button>
                                    <button onClick={()=>handleCart(pro)} className='btn fs-3'>
                                        <FaCartPlus style={{ color: 'green' }} />

                                    </button>
                                </div>
                            </Card>

                        </div>
                        ))
                      }

                    </div>
                    :
                    <div style={{ height: '80vh' }} className='d-flex align-items-center jusy-content-center flex-column'>
                        <img height={300} src="https://cdni.iconscout.com/illustration/premium/thumb/empty-shopping-cart-illustration-svg-download-png-8226907.png" alt="" />
                        <h3 className='fw-bold text-danger'>Empty wishlist</h3>


                    </div>
            }
        </>
    )
}

export default Wishlist