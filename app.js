const express = require("express");
const axios = require("axios");
const app = express();


app.use(express.static("public"));
app.set("view engine", "ejs");


app.get("/", (req, res) => {
  res.render("index");
});

// Joke
app.get("/joke", async (req, res) => {
  try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any");
    const data = response.data;

    let jokeText = "";
    if (data.type === "single") {
      jokeText = data.joke;
    } else {
      jokeText = `${data.setup} ... ${data.delivery}`;
    }

    res.render("joke", { joke: jokeText });
  } catch (error) {
    res.send("Error fetching joke.");
  }
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
