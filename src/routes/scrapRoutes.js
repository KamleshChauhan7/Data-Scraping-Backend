import express from "express";
import { getGooglePlaces } from "../controllers/googleController.js";
import { scrapeData } from "../controllers/scrapeController.js";
import {getProducts} from "../controllers/getProducts.js"
import {deleteScrapedData} from "../controllers/deleteScrappedData.js"

const router = express.Router();

router.post("/google-places", getGooglePlaces);
router.post("/scrape-data", scrapeData);
router.get("/allProducts",getProducts);
router.post("/deleteScrappedData",deleteScrapedData);


export default router;
