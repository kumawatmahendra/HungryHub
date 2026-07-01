import React from 'react'
import RestaurantCard from './RestaurantCard'
import resList from '../assets/mockData'

function Body() {


  return (
    <div className="body">
      <div className="search">Search</div>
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