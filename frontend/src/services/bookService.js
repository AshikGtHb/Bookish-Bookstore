import axios from "axios";

const API_URL = "http://localhost:5001/api/books";

export const fetchBooks = async (category, search, isbn, priceIndex, priceOrder) => {
  try {
    const params = {};
    if (category && category.toLowerCase() !== "all") params.category = category;
    if (search && search.trim() !== "") params.search = search;
    if (isbn) params.isbn = isbn;
    if (priceIndex !== undefined && priceIndex !== null) params.priceIndex = priceIndex;  // sorting based on selected price range 
    if (priceOrder !== null && priceOrder !==null) params.priceOrder = priceOrder; // sorting from highest to lowest/lowest to highest


    const res = await axios.get(API_URL, { params });
    return res.data;
  } catch (err) {
    console.error("Error fetching books:", err);
    return [];
  }
};




