import React, { useState } from 'react'
import RestaurantCard from './RestaurantCard'
import resList from '../assets/mockData'

function Body() {
  const [data, setData] = useState(0)

  return (
    <div className="body">
      <div className="filter">
        <button className="filter-btn" onClick={() => {
          let resList = resList.filter((res) => setData(res.info.avgRating > 4))
        }} >Top Rated Restaurant</button>
      </div>
      <div className="res-container">
        {
          // not using keys (not acceptable) <<<< index as key <<<< unique id (best practice) 
          resList.map((restaurant) =>
            <RestaurantCard key={restaurant.info.id} resData={restaurant} />

          )
        }



      </div>
    </div>
  )
}

export default Body