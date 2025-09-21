const express = require('express');
const mongoose = require('mongoose');
const ShortUrl = require('./models/shortUrl'); // Capitalize for model
const app = express();

// ✅ Fix MongoDB connection string
mongoose.connect('mongodb://127.0.0.1:27017/urlShortener', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false })); // ✅ fixed typo "extend" → "extended"

app.get('/', async (req, res) => {
  const shortUrls = await ShortUrl.find(); // ✅ use correct variable
  res.render('index', { shortUrls });
});

app.post('/shortUrls', async (req, res) => {
  await ShortUrl.create({ full: req.body.fullUrl }); // ✅ use model
  res.redirect('/');
});

app.get('/:shortUrl',async (req,res) =>{
   const shortUrl=await ShortUrl.findOne({ short:req.params.shortUrl})
   if (shortUrl == null) return res.sendStatus(404)

    shortUrl.clicks++
    shortUrl.save()
    res.redirect(shortUrl.full)
})

app.listen(process.env.PORT || 5000, () => {
  console.log('🚀 Server running on port 5000');
});
