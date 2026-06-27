import React from 'react'
import RestaurantCard from './RestaurantCard'

function Body() {
  return (
    <div className="body">
      <div className="search">Search</div>
      <div className="res-container">
        <RestaurantCard name="KFC" cuisine={"Burger,Chicken Nugs"} rating={"4.1 stars"} time={"40 min"} img={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/6/18/9ef1ed20-573a-4e03-ad49-0a3b9aea5cbc_70280.JPG"} />



      </div>
    </div>
  )
}

export default Body