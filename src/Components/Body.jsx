import { useEffect, useState } from 'react'
import RestaurantCard from './RestaurantCard'
import Shimmer from './Shimmer'

function Body() {
  const [listOfRestaurant, setListOfRestaurant] = useState([])
  const [filterRestaurant, setFilterRestaurant] = useState([])
  const [searchText, setSearchText] = useState("")

  useEffect(() => {
    fetchData()
  },[])

  const fetchData = async () => {
    const data = await fetch('https://corsproxy.io/?url=https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.02760&lng=72.58710&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING')
    const json = await data.json()
    // console.log(json)
    setListOfRestaurant(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [])
    setFilterRestaurant(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [])
  }

  return listOfRestaurant.length == 0 ? <Shimmer /> : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input type="text" className='search-box' value={searchText} onChange={(e) => setSearchText(e.target.value)} />

          <button onClick={() => {
            const filteredRestaurant = listOfRestaurant.filter((res) =>
              res.info.cuisines.join("").toLowerCase().includes(searchText.toLowerCase())
            )
            setFilterRestaurant(filteredRestaurant)
          }} >Search</button>

        </div>
        <button className="filter-btn" onClick={() => {
          const filteredList = listOfRestaurant.filter((res) => res.info.avgRating > 4.5)
          setFilterRestaurant(filteredList)
        }}
        >Top Rated Restaurant</button>
      </div>
      <div className="res-container">
        {
          // not using keys (not acceptable) <<<< index as key <<<< unique id (best practice) 
          filterRestaurant.map((restaurant) =>
            <RestaurantCard key={restaurant.info.id} resData={restaurant} />
          )
        }
      </div>
    </div>
  )
}

export default Body



