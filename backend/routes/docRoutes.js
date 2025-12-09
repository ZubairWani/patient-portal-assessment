// backend/routes/docRoutes.js
const express = require('express');
const router = express.Router();
const docController = require('../controllers/docController');
const upload = require('../middlewares/fileUpload');

router.post('/upload', upload.single('file'), docController.uploadDocument);
router.get('/', docController.getAllDocuments);
router.get('/:id', docController.downloadDocument);
router.delete('/:id', docController.deleteDocument);

module.exports = router;