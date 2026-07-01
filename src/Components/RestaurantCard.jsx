import React from 'react'

function RestaurantCard({ resData }) {
  const { id, name, cuisines, costForTwo, avgRating, slaString, cloudinaryImageId } = resData?.info || resData?.info?.sla
  return (
    <>
      <div className="res-card">
        <img className='res-logo' src={cloudinaryImageId} alt="res-logo" />
        <h3>{name}</h3>
        <h4>{cuisines.join(" ")}</h4>
        <h4>{costForTwo}</h4>
        <h4>{avgRating}</h4>
        <h4>{slaString}</h4>
      </div>
    </>
  )
}

export default RestaurantCard