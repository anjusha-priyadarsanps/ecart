import React from 'react'
import { SiShopify } from "react-icons/si";
import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io5";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaPhoneFlip } from "react-icons/fa6";
function Footer() {
    return (
        <div style={{ backgroundColor: '#ff4500' }} className='p-5'>
            <div className="row">
                <div className="col-lg-4 text-light fs-5 ">
                    <h2 className='text-light fw-bold '> <SiShopify className=' fs-2 me-3' style={{ color: 'green' }} />
                        {' '}
                        Shopify</h2>
                    <p className='mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis dicta, vero voluptatum qui nobis beatae ex maiores sequi

                    </p>
                    <p> code is liscensed by luminar</p>

                    <p> currently v5.3.2</p>
                </div>
                <div className="col-lg-2">
                    <h3 className='text-light'>Links</h3>
                    <Link className='fs-5 d-block text-decoration-none text-light' to={'/'}>Home</Link>
                    <Link className='fs-5 d-block text-decoration-none text-light' to={'/cart'}>Cart</Link>
                    <Link className='fs-5 d-block text-decoration-none text-light' to={'/wishlist'}>Wishlist</Link>


                </div>
                <div className="col-lg-2">
                    <h3 className='text-light'>Guided</h3>
                    <Link className='fs-5 d-block text-decoration-none text-light' to={'/'}>Reat</Link>
                    <Link className='fs-5 d-block text-decoration-none text-light' to={'/cart'}>React Bootstrap</Link>
                    <Link className='fs-5 d-block text-decoration-none text-light' to={'/wishlist'}>React Router Dom</Link>

                </div>
                <div className="col-lg-4">
                    <h3 className='text-light'>Contact Us</h3>
                    <div className='d-flex '>
                        <input type="text" placeholder='email' className='bg-light form-control' />
                        <button className='btn btn-success ms-2' ><FaArrowRight /></button>
                    </div>
                    <div className='d-flex align-items-center justify-content-between fs-3  mt-4' style={{ color: 'green' }}>
                        <IoLogoFacebook />
                        <FaTwitter />
                        <FaInstagram />
                        <FaGithub />
                        <FaLinkedin />
                        <FaPhoneFlip />
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Footer