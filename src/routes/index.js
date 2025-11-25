const express = require("express");
const router = express.Router();

router.use("/Users", require("./usersRoutes"));
router.use("/Suppliers", require("./supplierRoutes"));
router.use("/Stores", require("./storeRoutes"));
router.use("/Products", require("./productRoutes"));
router.use("/Orders", require("./orderRoutes"));
router.use("/Campaigns", require("./campaingRoutes"));

module.exports = router;
