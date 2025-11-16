import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../../public/list.json";
import Cards from './Cards';


function Responsive() {
    const filterdata=list.filter(data=>data.Category=="Free");
    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    return (
        <>
            <div className='container max-w-screen-2xl md:px-20 p-4 mx-auto p-3'>
                <div className='py-8'>
                    <h1 className='font-bold text-2xl'>Offered Freely</h1>
                    <p>These Books are offere free of cost for the purpose of learning</p>

                </div>
                <div>
                    <div className="slider-container">
                        <Slider {...settings}>
                        {filterdata.map(item=>
                        
                           <Cards item={item} key={item.Id}/>
                        )}
                        </Slider>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Responsive;

