import express from "express";
import { storeVisitor, getVisitor } from "../controllers/visitor.controller.js";

const router = express.Router();

router.post("/", storeVisitor);
router.get("/", getVisitor);

export default router;