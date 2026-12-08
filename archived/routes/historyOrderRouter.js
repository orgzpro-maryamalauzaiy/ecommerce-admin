const express = require("express");
const {
  historyOrder,
} = require("../../api/apis/controllers/historyOrdersController");
const { verifyUser } = require("../../api/apis/utils/verifyToken");

const router = express.Router();

router.get("/", verifyUser, historyOrder);
