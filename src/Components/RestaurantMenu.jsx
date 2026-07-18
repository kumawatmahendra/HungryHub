import { useEffect } from "react"


function RestaurantMenu() {

  useEffect(() => {f
    fetchMenu()
  }, []);

  const fetchMenu = async () => {
    const data = await fetch('https://corsproxy.io/?url=www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=23.02760&lng=72.58710&restaurantId=47589&catalog_qa=undefined&submitAction=ENTER');
    const json = await data.json()
    console.log(json)
  }
  return (
    <div className="menu">
      <h1>ReataurantMenu</h1>
      <h2>Menu</h2>
    </div>
  )
}

export default RestaurantMenu