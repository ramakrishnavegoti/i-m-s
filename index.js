const express = require("express");
const mongoose = require("mongoose");
const i18next = require("i18next");
const i18nextMiddleware = require("i18next-http-middleware");
const Backend = require("i18next-fs-backend");
i18next
  .use(Backend)
  .use(i18nextMiddleware.LanguageDetector)
  .init({
    fallbackLng: "en",
    backend: {
      loadPath: "./locales/{{lng}}.json",
    },
  });
require("dotenv").config();
const booksRoute = require("./routes/books.route");
const app = express();
app.use(express.json());
app.use(i18nextMiddleware.handle(i18next));
app.use("/api/books", booksRoute);
app.get("/testing", (req, res) => {
  res.send(req.t("welcome"));
});
mongoose
  .connect(process.env.CONNECTION_STRING)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Could not connect to MongoDB", err));

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}!`);
});
