const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');
const auth = require('../middleware/auth'); // jika CRUD ingin pakai auth middleware

// CRUD
router.get('/', itemController.getAllItems);              // GET semua item
router.get('/:id', itemController.getItemById);           // GET item berdasarkan ID
router.post('/', auth, itemController.createItem);        // CREATE item (butuh login)
router.put('/:id', auth, itemController.updateItem);      // UPDATE item
router.delete('/:id', auth, itemController.deleteItem);   // DELETE item

module.exports = router;
