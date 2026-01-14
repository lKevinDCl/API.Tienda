const express = require ("express");
const methodOverride = require("method-override");
const router = require("./router");
const mongoose = require("mongoose");
//const { IAMRouter, IAMSwagger } = require("aloux-iam");
//const swaggerUI = require("swagger-ui-express");

//base de datos
mongoose.connect(process.env.DB, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: true,
    useUnifiedTopology :true,
});

// CORS
// app.use(function (req, res, next) {
//   res.setHeader(
//     "Access-Control-Allow-Origin",
//     process.env.ACCESS_CONTROL_ALLOW_ORIGIN
//   );
//   res.setHeader(
//     "Access-Control-Allow-Methods",
//     "GET, POST, OPTIONS, PUT, PATCH, DELETE"
//   );
//   res.setHeader(
//     "Access-Control-Allow-Headers",
//     "X-Requested-With,content-type,Authorization"
//   );
//   res.setHeader("Access-Control-Allow-Credentials", true);
//   next();
// });

const app = express();
app.use(express.json());
app.use(methodOverride());
//app.use(IAMRouter);
app.use(router);

// Swagger IAM
// app.use(
//     "/docs-iam",
//     swaggerUI.serveFiles(IAMSwagger, {}),
//     swaggerUI.setup(IAMSwagger)
// );


app.listen(3000, ()=>{
    console.log("servidor escuchando en http://localhost:3000")
});

module.exports = app;
