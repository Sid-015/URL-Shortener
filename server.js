const express = require("express");
const mongoose = require("mongoose");
const ShortUrl = require("./models/shortUrl"); // importing the shortUrl.js file which contains the mongodb schema
const app = express();

mongoose.connect("mongodb://localhost/urlShortener");
console.log("MongoDB connected");

app.set("view engine", "ejs"); //A view engine (or template engine) is a server-side software component that transforms templates containing placeholders and logic into final HTML sent to a user’s browser.
app.use(express.urlencoded({ extended: false })); //express.urlencoded() is a built-in middleware function in the Express.js framework that parses incoming request payloads with URL-encoded data, typically data submitted from an HTML form.

app.get("/", async (req, res) => {
  const shortUrls = await ShortUrl.find(); // get all the shorturls inside the table.
  res.render("index", { shortUrls: shortUrls }); // Pass the shorturls as object to the view.
});

app.post("/shortURLs", async (req, res) => {
  await ShortUrl.create({ full: req.body.fullURL });
  // This is synchronous, needs to be made asynchronous
  // Creating a new shareurl, the one that's been imported earlier
  //adds the fullURL value to full in the db created.
  res.redirect("/");
});

app.get("/:shortUrl", async (req, res) => {
  const shortUrl = await ShortUrl.findOne({ short: req.params.shortUrl }); // finding the shortUrl with short as ID.
  if (shortUrl == null) res.sendStatus(404);

  shortUrl.clicks++;
  await shortUrl.save();

  res.redirect(shortUrl.full); // redirect to the associated fullUrl.
});

app.listen(process.env.PORT || 3000);
