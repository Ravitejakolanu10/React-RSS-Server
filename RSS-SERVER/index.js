import express from "express";
import RSSParser from "rss-parser";
import cors from "cors"

const app = express()
const port = 4000;

app.use(cors());

const feedURL = "http://telugustop.com/feed/";

let articles = []

const parser = new RSSParser();

const parse = async url => {
    const feed = await parser.parseURL(url);
    feed.items.forEach(item => {
        articles.push({ item })
    })    
}

parse(feedURL);

app.listen(port, ()=> {
    console.log("Server is running");
    
})

app.get("/" , (req, res) =>{
    res.send(articles);
})