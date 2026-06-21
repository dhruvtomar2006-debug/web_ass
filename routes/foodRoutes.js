const express = require("express");
const router = express.Router();

const Food = require("./models/Food.js");


// READ ALL

router.get("/", async (req, res) => {

    let foods;

    if(req.query.sort === "asc"){
        foods = await Food.find().sort({price:1});
    }

    else if(req.query.sort === "desc"){
        foods = await Food.find().sort({price:-1});
    }

    else{
        foods = await Food.find();
    }

    res.render("index",{foods});
});


// ADD PAGE

router.get("/add", (req,res)=>{
    res.render("addFood");
});


// CREATE

router.post("/add", async(req,res)=>{

    await Food.create(req.body);

    res.redirect("/");
});


// EDIT PAGE

router.get("/edit/:id", async(req,res)=>{

    const food = await Food.findById(req.params.id);

    res.render("editFood",{food});
});


// UPDATE

router.put("/edit/:id", async(req,res)=>{

    await Food.findByIdAndUpdate(
        req.params.id,
        req.body
    );

    res.redirect("/");
});


// DELETE

router.delete("/:id", async(req,res)=>{

    await Food.findByIdAndDelete(req.params.id);

    res.redirect("/");
});


// SEARCH

router.get("/search", async(req,res)=>{

    const keyword = req.query.keyword;

    const foods = await Food.find({
        foodName:{
            $regex: keyword,
            $options:"i"
        }
    });

    res.render("search",{foods});
});

module.exports = router;