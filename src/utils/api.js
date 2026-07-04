export const fetchRestaurants = async (lat = "23.02760", lng = "72.58710") => {
  try {
    const response = await fetch(
      `https://corsproxy.io/?url=/swiggy/dapi/restaurants/list/v5?lat=${lat}&lng=${lng}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    throw error;
  }
};