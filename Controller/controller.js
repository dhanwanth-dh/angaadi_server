import userCollection from '../Model/userModel.js'
import productCollection from '../Model/productmodel.js'

// Collections.userCollection

import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'

dotenv.config()

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JSON_WEB, { expiresIn: "1h" })
}

export const signup = async (req, res) => {
    const { firstname, lastname, shopname, address, phone, email, username, password } = req.body

    try {
        const existinguser = await userCollection.findOne({ email })
        if (existinguser) return res.status(400).json({ message: "You already have an account. Log in ?" })
        const usernam = await userCollection.findOne({ username })
        if (usernam) return res.status(400).json({ message: "Username not available" })

        const hash = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, hash)
        const user = userCollection({
            firstname,
            lastname,
            shopname,
            address,
            phone,
            email,
            username,
            password: hashedPassword,
        })
        await user.save();
        res.json({
            _id: user.id,
            firstname: user.firstname,
            lastname: user.lastname,
            shopname: user.shopname,
            address: user.address,
            phone: user.phone,
            email: user.email,
            username: user.username,
            role: user.role,
            jwt: generateToken(user._id)
        })
    } catch (err) {
        res.status(500).json({ message: err })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userCollection.findOne({ email })
        if (!user) return res.status(401).json({ message: "Invalid credentials: Account does not exist" })

        const checkpass = await bcrypt.compare(password, user.password)
        if (!checkpass) return res.status(401).json({ message: "Invalid credentials: Email or password doesn't match" })
        res.json({
            _id: user.id,
            firstname: user.firstname,
            lastname: user.lastname,
            shopname: user.shopname,
            address: user.address,
            phone: user.phone,
            email: user.email,
            username: user.username,
            role: user.role,
            jwt: generateToken(user._id)
        })
    } catch (err) {
        res.status(500).json({ message: err })
    }
}

export const getproducts = async (req, res) => {
    try {
        const data = await productCollection.find();
        res.json(data)
    } catch (err) {
        res.status(500).json({ message: err })
    }
}

export const addProducts = async (req, res) => {
    const { imag, name, rating, description } = req.body
    try {
        const data = new productCollection({ imag, name, rating, description });
        await data.save()
        res.status(201).json({ mess: "data has been stored" })
    } catch (err) {
        res.status(500).json({ message: err })
    }
}
