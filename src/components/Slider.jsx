import React from 'react'
import asus from "../assets/images/asus.png";
import { Link } from "react-router-dom";

const Slider = () => {
  return (
    <div className='col-md-10 slider'>
        <div id="carouselExample" className="carousel slide">
            <div className="carousel-inner">
            <div className="carousel-item active">
                <Link to="/item">
                <img src={asus} className="d-block w-100" alt="Asus Laptop Offer" />
                </Link>
            </div>

            <div className="carousel-item">
                <Link to="/item">
                <img src={asus} className="d-block w-100" alt="Asus Laptop Deal" />
                </Link>
            </div>

            <div className="carousel-item">
                <Link to="/item">
                <img src={asus} className="d-block w-100" alt="Asus Laptop Sale" />
                </Link>
            </div>
            </div>

            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
            </div>
    </div>
  )
}

export default Slider