


const path = require('path');


require('dotenv').config({ path: './.env' });
const port = process.env.PORT || 3000;


const express = require('express');
const expressLayouts = require('express-ejs-layouts');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));


app.set('view engine', 'ejs');
app.set('views', './views');
app.use(expressLayouts);
app.set('layout', './layouts/layout');


const jokesRouter = require('./routes/jokesRouter');
app.use('/jokes', jokesRouter);


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
