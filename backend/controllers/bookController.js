// backend/controllers/bookController.js
import Book from "../models/bookModel.js";
import Review from "../models/reviewModel.js";

export const getBooks = async (req, res) => {
  try {
    let { category, search, isbn, priceIndex, priceOrder } = req.query;
    const query = {};

    // build conditions array
    const conditions = [];

    // category filter
    if (category && category.toLowerCase() !== "all") {
      category = category.trim().toLowerCase();
      conditions.push({ category: new RegExp(category, "i") });
    }

    // search filter
    if (search && search.trim() !== "") {
      const regex = new RegExp(search.trim(), "i");
      conditions.push({
        $or: [
          { title: regex },
          { author: regex },
          { isbn: regex }
        ]
      });
    }


    const priceRanges = [
      { price: { $lt: 15.00 } },
      { price: { $gt: 15.00, $lt: 25.00 } },
      { price: { $gt: 25.00, $lt: 50.00 } }
    ];

    if (priceIndex !== undefined && priceRanges[priceIndex]) {
      conditions.push(priceRanges[priceIndex]);
    }



    if (isbn && isbn.trim() !== "") {
      conditions.push({ isbn: isbn });
    }

    if (priceOrder != null && priceOrder != "") {

      let sortPrice;

      if (priceOrder == 0) {
        sortPrice = [{ $sort: { price: 1 } }];  // lowest to highest
      } else if (priceOrder == 1) {
        sortPrice = [{ $sort: { price: -1 } }];   //highest to lowest
      }

      const books = await Book.aggregate(sortPrice);
      res.json(books);
    }



    // only apply $and if there are conditions
    const finalQuery = conditions.length > 0 ? { $and: conditions } : {};

    console.log("Final MongoDB query:", finalQuery);

    const books = await Book.find(finalQuery);
    console.log(`Found ${books.length} books`);

    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};



export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    console.error("Error fetching book by ID:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

