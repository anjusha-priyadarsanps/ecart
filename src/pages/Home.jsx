import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { fetchProduct } from '../redux/slices/productSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Spinner } from 'react-bootstrap';
import Pagination from '../components/Pagination';
import { TbPlayerTrackPrevFilled } from "react-icons/tb";


function Home() {
    const { loading, products, error } = useSelector(state => state.product)
    console.log(loading, products, error);
    const [currentPage, setCurrentPage] = useState(1)

    let cardPerPage = 6
    let endingIndex = currentPage * cardPerPage
    let startingIndex = endingIndex - cardPerPage
    if (startingIndex > products.length) {
        setCurrentPage(1)
    }
    let currentProducts = products.slice(startingIndex, endingIndex)
    console.log(currentProducts);
    



    const dispatch = useDispatch()
    useEffect(() => {

        dispatch(fetchProduct())

    }, [])




    return (
        <>
            {
                loading ?
                    <div className='text-center my-5'>
                        {/* spinner */}
                        <Spinner animation="border" variant="warning" />
                    </div>
                    :
                    <div className="row m-5">
                        {
                            currentProducts?.length > 0 ?

                                currentProducts?.map(pro => (
                                    <div key={pro?.id} className="col-lg-4">
                                        <Card className='mt-2' style={{ width: '18rem' }}>
                                            <Card.Img variant="top" src={pro?.thumbnail} />
                                            <Card.Body>
                                                <Card.Title className='text-primary fw-bold text-center fs-4'>{pro?.title.slice(0, 10)}...</Card.Title>
                                                <Card.Text >
                                                    <Link to={`/view/${pro.id}`} className='text-danger d-block text-center fs-5'>View More...</Link>
                                                </Card.Text>
                                            </Card.Body>
                                        </Card>
                                    </div>

                                ))
                                :
                                <div className='tet-center my-5 text-danger'>No Products Found</div>
                        }





                    </div>

            }
            <div className='text-center my-5'>
                <Pagination cardPerPage={cardPerPage} toatalProducts={products?.length} setCurrentPage={setCurrentPage} currentPage={currentPage} />

            </div>
        </>
    )
}

export default Home