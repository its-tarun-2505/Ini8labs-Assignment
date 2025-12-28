import pool from "../config/db.js";
import fs from "fs";
import path from "path";

export const uploadDocument = async (req, res) => {
  try {
    const { filename, originalname, size } = req.file;

    await pool.query(
      "INSERT INTO documents (filename, original_name, size) VALUES ($1,$2,$3)",
      [filename, originalname, size]
    );

    res.status(201).json({ message: "File uploaded successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDocuments = async (_, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM documents ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const downloadDocument = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT filename, original_name FROM documents WHERE id=$1",
      [id]
    );

    const filePath = path.join("uploads", result.rows[0].filename);
    res.download(filePath, result.rows[0].original_name);
  } catch (error) {
    res.status(404).json({ message: "File not found" });
  }
};

export const previewDocument = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT filename FROM documents WHERE id = $1",
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ message: "File not found" });
    }

    const filePath = path.join("uploads", result.rows[0].filename);

    // Important headers for preview
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline");

    res.sendFile(path.resolve(filePath));
  } catch (error) {
    res.status(404).json({ message: "Unable to preview file" });
  }
};


export const deleteDocument = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT filename FROM documents WHERE id=$1",
      [id]
    );

    fs.unlinkSync(`uploads/${result.rows[0].filename}`);
    await pool.query("DELETE FROM documents WHERE id=$1", [id]);

    res.json({ message: "File deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
