import React from 'react'

function RestaurantCard({ name, img, cuisine, rating, time }) {
  return (
    <>
      <div className="res-card">
        <img className='res-logo' src={img} alt="res-logo" />
        <h3>{name.restaurantName}</h3>
        <h4>{cuisine}</h4>
        <h4>{rating}</h4>
        <h4>{time}</h4>
      </div>

    </>
  )
}

export default RestaurantCard