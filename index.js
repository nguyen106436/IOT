const express = require('express')
const app = express()
require('dotenv').config();
var cors = require('cors')
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/iot');

var bodyParser = require('body-parser')
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors())

// Gắn routes
const locationRouter = require('./api/routes/location.route');
app.use('/api', locationRouter);

app.get('/', (req, res) => {
    res.send({
        "name": "Phan Nhat Nguyen",
        "email": "Nguyen106436@donga.edu.vn",
        "password": "12345"
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
	console.log(`Server is running at http://localhost:${port}`);
});
