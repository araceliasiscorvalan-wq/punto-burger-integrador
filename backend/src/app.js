const express = require('express');
const cors = require('cors');
const ordersRouter = require('./routes/orders.routes');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');
const corsOptions = require('./config/corsOptions');

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/orders', ordersRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
