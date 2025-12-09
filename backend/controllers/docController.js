// backend/controllers/docController.js
const db = require('../config/db');
const fs = require('fs');

// Upload File
exports.uploadDocument = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded or invalid format (PDF only).' });
    }

    const { originalname, path: filePath, size } = req.file;
    const query = `INSERT INTO documents (filename, filepath, size) VALUES (?, ?, ?)`;

    db.run(query, [originalname, filePath, size], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'File uploaded successfully', id: this.lastID });
    });
};

// List Files
exports.getAllDocuments = (req, res) => {
    const query = `SELECT * FROM documents ORDER BY created_at DESC`;
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};

// Download File
exports.downloadDocument = (req, res) => {
    const id = req.params.id;
    db.get(`SELECT * FROM documents WHERE id = ?`, [id], (err, row) => {
        if (err || !row) return res.status(404).json({ error: 'File not found' });
        res.download(row.filepath, row.filename);
    });
};

// Delete File
exports.deleteDocument = (req, res) => {
    const id = req.params.id;
    db.get(`SELECT * FROM documents WHERE id = ?`, [id], (err, row) => {
        if (err || !row) return res.status(404).json({ error: 'File not found' });

        fs.unlink(row.filepath, (fsErr) => {
            if (fsErr && fsErr.code !== 'ENOENT') console.error("File delete error:", fsErr);

            db.run(`DELETE FROM documents WHERE id = ?`, [id], (dbErr) => {
                if (dbErr) return res.status(500).json({ error: dbErr.message });
                res.json({ message: 'Document deleted successfully' });
            });
        });
    });
};