import React from 'react'
import { CDN_URL } from '../assets/constants'

function RestaurantCard({ resData }) {
  const { name, cuisines, costForTwo, avgRating, cloudinaryImageId, sla } = resData?.info
  const { slaString } = sla

  return (
    <div className="res-card">
      <img className='res-logo' src={CDN_URL + cloudinaryImageId} alt="res-logo" />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{costForTwo}</h4>
      <h4>{slaString}</h4>
    </div>
  )
}

export default RestaurantCard