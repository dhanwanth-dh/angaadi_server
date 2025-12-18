import { signup, login, getproducts, addProducts } from '../Controller/controller.js'
import express from 'express'

const router = express.Router();
router.post('/signup', signup);
router.post('/login', login);
router.get('/getproducts', getproducts);
router.post('/addproducts', addProducts);

export default router;