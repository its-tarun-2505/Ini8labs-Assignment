import express from "express";
import upload from "../middleware/upload.js";
import {
  uploadDocument,
  getDocuments,
  downloadDocument,
  previewDocument,
  deleteDocument,
} from "../controllers/document.controller.js";

const router = express.Router();

router.post("/", upload.single("file"), uploadDocument);
router.get("/", getDocuments);
router.get("/:id/download", downloadDocument);
router.get("/:id/preview", previewDocument);
router.delete("/:id", deleteDocument);

export default router;
