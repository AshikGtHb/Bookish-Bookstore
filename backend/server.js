// server.js
import app from "./app.js";


app.use((req, res, next) => {
  console.log("---- CORS MIDDLEWARE RAN ----");
  next();
});


const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
