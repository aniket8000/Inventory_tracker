const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/itemController');

router.get('/', ctrl.getItems);
router.get('/:id', ctrl.getItem);
router.post('/', ctrl.createItem);
router.put('/:id', ctrl.updateItem);
router.delete('/:id', ctrl.deleteItem);
router.patch('/:id/adjust', ctrl.adjustQuantity);

module.exports = router;
