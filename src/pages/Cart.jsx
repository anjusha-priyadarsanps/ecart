import React from 'react'
import { FaTrash } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { decrementQuantity, emptyCart, incrementQuantity, removeCartItem } from '../redux/slices/cartSlice';


function Cart() {
  const cart = useSelector(state => state.cart)
  const dispatch=useDispatch()

  const handleDecrement=(id)=>{

    const existingProduct=cart.find(pro=>pro.id==id)
    if(existingProduct){
      if(existingProduct.quantity>1){
        dispatch(decrementQuantity(id))
      }
      else{
        dispatch(removeCartItem(id))
      }
    }


    
  }
  const handleCheckout=()=>{
    alert("Your Order Placed Successfully....Thank you for shopping with us")
    dispatch(emptyCart())
  }

  return (
    <div className='p-5'>
      <h1 className='text-danger text-center '>Cart Summary</h1>
      {
        cart?.length > 0 ?
          <div className="row">
            <div className="col-lg-8">
              <table className='table mt-5'>
                <thead className='text-primary fs-5'>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Image</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>...</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    cart?.map((pro, index) => (
                      <tr>
                        <td>{index + 1}</td>
                        <td>{pro?.title}</td>
                        <td>
                          <img src={pro?.thumbnail} width={'50px'} />
                        </td>
                        <td>
                          <button className='btn fw-bolder fs-5' onClick={()=>handleDecrement(pro?.id)}>-</button><span>{pro?.quantity}</span><button className='btn fw-bolder fs-5' onClick={()=>dispatch(incrementQuantity(pro?.id))}>+</button>
                        </td>
                        <td>{pro?.totalPrice}</td>
                        <td>
                          <button onClick={()=>dispatch(removeCartItem(pro?.id))} className='btn' style={{ color: 'red' }}><FaTrash /></button>
                        </td>
                      </tr>

                    ))
                  }
                </tbody>

              </table>
              <div>
                <button onClick={()=>dispatch(emptyCart())} className='btn text-light fw-bold' style={{ backgroundColor: 'red' }}>Empty Cart</button>
                <Link to={'/'} className='btn btn-info text-light fw-bold ms-5' >Shope  More</Link>

              </div>
            </div>
            <div className="col-lg-4">
              <div className='card p-3 mt-5 text-center'>
                <h4 className='text-primary'>Total Items: <span className='text-danger'>{cart?.length}</span></h4>
                <h2 className='text-primary'>Total Amount: <span className='text-danger'>{Math.ceil(cart.reduce((sum,pro)=>sum+pro.totalPrice,0))}</span></h2>
                <button className='btn btn-danger' onClick={handleCheckout}>CHECKOUT</button>



              </div>
            </div>
          </div>
          :
          <div className='text-center'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTO0wh_URr3IasrjDqnqAwJd23nmKJ0ry7Yg&s" alt="" />
            <h3 className='text-center my-5'>Empty Cart</h3>
          </div>
      }


    </div>
  )
}

export default Cart