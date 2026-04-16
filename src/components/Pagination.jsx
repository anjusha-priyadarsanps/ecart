import React from 'react'
import { TbPlayerTrackPrevFilled } from "react-icons/tb";
import { TbPlayerTrackNextFilled } from "react-icons/tb";
function Pagination({ cardPerPage, toatalProducts, setCurrentPage, currentPage }) {
    let pages = []
    for (let i = 1; i <= Math.ceil((toatalProducts / cardPerPage)); i++) {

        pages.push(i)



    }
    return (
        <>


            <button onClick={() => setCurrentPage(currentPage - 1)} className='btn' disabled={currentPage == 1}><TbPlayerTrackPrevFilled /></button>
            {
                pages.map(page => (
                    <button onClick={() => setCurrentPage(page)} className={`btn mx-1 ${currentPage==page?'bg-danger text-light':''}`}>{page}</button>
                ))

            }
            <button onClick={() => setCurrentPage(currentPage + 1)} className='btn' disabled={currentPage == pages.length}><TbPlayerTrackNextFilled /></button>



        </>
    )
}

export default Pagination