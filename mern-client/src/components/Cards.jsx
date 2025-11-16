import React from 'react'

function Cards({item}) {
    return (
        <>
            <div>
                <div className="card bg-base-100 w-92 px-4  shadow-sm hover:scale-110 duration-400">
                    <figure>
                        <img
                            src={item.Image}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">
                           {item.Id} {item.Name}
                            <div className="badge badge-secondary">{item.Category}</div>
                        </h2>
                        <p>{item.Description}</p>
                        <div className="card-actions justify-between">
                            <div className="badge badge-outline">${item.Price}</div>
                            <div className="badge badge-outline hover:bg-pink-400 hover:text-white hover:p-2 border border-[2px]">Buy Now</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cards
