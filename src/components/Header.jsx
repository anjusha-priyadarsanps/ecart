import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { SiShopify } from "react-icons/si";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import Badge from 'react-bootstrap/Badge';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { searchProduct } from '../redux/slices/productSlice';


function Header() {
    const dispatch=useDispatch()
        const wishlist = useSelector(state => state.wishlist)
            const cart=useSelector(state=>state.cart)
        

    return (
        <Navbar style={{ backgroundColor: '#ff4500' }}>
            <Container>
                <Navbar.Brand  >
                    <Link to={'/'} style={{ color: 'FE8800' }} className=' fw-bold fs-3 text-decoration-none'>
                        <SiShopify className=' fs-2 me-3' style={{ color: 'green' }} />
                        {' '}
                        Shopify
                    </Link>
                </Navbar.Brand>
                <input onChange={(e)=>dispatch(searchProduct(e.target.value.toLowerCase()))} type="text" placeholder='search product here!' className='form-control w-50 bg-light' />
                <div className='d-flex align-items-cenetr fs-3'>
                    <div>
                        <Link to={'/wishlist'}><FaHeart style={{ color: '#4b0000' }} className='ms-3 ' /><Badge bg="">{wishlist?.length}</Badge></Link>
                    </div>
                    <div>
                        <Link to={'/cart'}>
                            <FaShoppingCart style={{ color: 'green' }} />
                            <Badge bg="">{cart?.length}</Badge>
                        </Link>
                    </div>                </div>
            </Container>
        </Navbar>
    )
}

export default Header