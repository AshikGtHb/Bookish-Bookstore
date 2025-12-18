import { useEffect, useState } from "react";
import { fetchBooks } from "../services/bookService";
import { useCart } from "../context/CartContext";
import BookCard from "../components/BookCard";
import "../components/CataloguePage.css";
import React from 'react';
import Topbar from "../components/Topbar";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";



function CataloguePage() {

  const { category } = useParams();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const navigate = useNavigate();
  const search = params.get("query");

  const [books, setBooks] = useState([]);
  const { addToCart } = useCart();
  const [priceFilterChecked, setPriceFilterChecked] = useState(null);
  const [categoryFilterChecked, setCategoryFilterChecked] = useState(null);
  const [seePriceFilter, setSeePriceFilter] = useState(false);
  const [seeCategoryFilter, setSeeCategoryFilter] = useState(false);
  const [priceOrder, setPriceOrder] = useState(null);

  function handlePriceFilter(e, index) {

    if (e.target.checked) {
      setPriceFilterChecked(index);
    } else {
      setPriceFilterChecked(null);

    }
  }
  function handleCategoryFilter(e, category) {
  if (e.target.checked) {
    // Set state for controlled checkbox
    setCategoryFilterChecked(category);
    // Navigate to the category page
    if (category) {
      navigate(`/catalogue/${category}`);
    }
  } else {
    // Uncheck the checkbox
    setCategoryFilterChecked(null);
    // Optional: navigate back to general catalogue
    navigate(`/catalogue`);
  }
}


function handlePriceOrder(orderIndex) {

    setPriceOrder(orderIndex);
  }



  useEffect(() => {
    fetchBooks(category, search, null, priceFilterChecked, priceOrder).then(setBooks);
    console.log(priceFilterChecked);

  }, [category, search, priceFilterChecked, priceOrder]);

  console.log("Category prop:", category);

  function handleSeePriceFilter(checkbox) {

    setSeePriceFilter(!seePriceFilter);
  }
  function handleSeeCategoryFilter(checkbox) {
    setSeeCategoryFilter(!seeCategoryFilter);
  }


  function handleResetFilter(){
    setCategoryFilterChecked(null);
    setPriceFilterChecked(null);
    navigate(`/catalogue`);
  }



  return (

    <div className="catalogue-wrapper">

      <Topbar category={category} />
      <div className="catalogue-container">
        <aside className="filter-sidebar">
          <h3 className="filter-title">Filter by</h3>
          <div className="filter-box">
            <div className="filter-item" onClick={handleSeePriceFilter}>
              Price
            </div>
            {seePriceFilter && (
              <div className="price-dropdown" >

                <p><input type="checkbox"
                 onChange={(e) => handlePriceFilter(e, 0)} 
                 checked={priceFilterChecked === 0}

                 />
                  Under $15 </p>
                <p><input type="checkbox" 
                onChange={(e) => handlePriceFilter(e, 1)}
                  checked={priceFilterChecked === 1}

                />
                  $15 - $25</p>
                <p><input type="checkbox" 
                onChange={(e) => handlePriceFilter(e, 2)}
                 checked={priceFilterChecked === 2}
 
                />
                  $25 - $50</p>


              </div>
            )}
            <div className="filter-item" onClick={handleSeeCategoryFilter}>Category </div>
            {seeCategoryFilter && (<div className="price-dropdown" >
              <p><input type="checkbox"
              checked = {categoryFilterChecked === "all"}
              onChange={(e) => handleCategoryFilter(e, "all")}
               />
                All</p>
              <p><input type="checkbox" 
              checked = {categoryFilterChecked === "fiction"}
              onChange={(e) => handleCategoryFilter(e, "fiction")}
               />
                Fiction  </p>
              <p><input type="checkbox" 
              checked = {categoryFilterChecked === "non-fiction"}
              onChange={(e) => handleCategoryFilter(e, "non-fiction")} 
              />
                Non-Fiction</p>
              <p><input type="checkbox" 
              checked = {categoryFilterChecked === "mystery"}
              onChange={(e) => handleCategoryFilter(e, "mystery")}
               />
                Mystery</p>
              <p><input type="checkbox" 
              checked = {categoryFilterChecked === "romance"}
              onChange={(e) => handleCategoryFilter(e, "romance")} />
                Romance </p>
              <p><input type="checkbox" 
              checked = {categoryFilterChecked === "history"}
              onChange={(e) => handleCategoryFilter(e, "history")} 
              />
                History</p>

            </div>)}

          </div>
                      <button className="reset-filters" onClick={handleResetFilter}>Reset Filters</button>

        </aside>

        <main className="catalogue-content">
          <div className="catalogue-header">
            <div>
              Sort by:
              <select onChange={(e) => handlePriceOrder(e.target.value)}>
                <option value="">Best Match</option>
                <option value="0">Price Low to High</option>
                <option value="1">Price High to Low</option>
              </select>

            </div>
            <p>Showing {books.length} results</p>
          </div>

             {(books.length === 0) && (<p style={{color: "grey",marginTop:"4rem"}}>No books found</p>)}


          <div className="book-grid">
            {books.map((b) => (
              <BookCard key={b._id} book={b} addToCart={addToCart} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default CataloguePage;