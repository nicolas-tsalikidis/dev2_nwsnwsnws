import express from "express";
import expressLayouts from "express-ejs-layouts";
import path from "path";
import { getNews, getNewsBySlug } from "./data/newsService";

const app = express();
const port = process.env.PORT || 3000;


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layout");
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "..", "public")));


app.get("/", (req, res) => {
  const news = getNews();
  res.render("index", { title: "Nieuws", news });
});

app.get("/news/:slug", (req, res) => {
  const slug = req.params.slug;
  const article = getNewsBySlug(slug);

  if (!article) {
    return res.status(404).render("404", { title: "Niet gevonden" });
  }

  res.render("detail", { title: article.title, article });
});



app.use((req, res) => {
  res.status(404).render("404", { title: "Niet gevonden" });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});