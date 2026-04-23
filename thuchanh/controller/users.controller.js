import User from '../model/users.js'

export const createUser = async (req, res) => {
    try {
        const { email, userName, password } = req.body
        const newUser = await User.create({ email, userName, password })
        res.status(201).json({ message: "User created successfully", user: newUser })
    } catch(err) {
        res.status(500).json({ message: "Failed to create user", error: err.message })
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        res.status(200).json({ message: "User Fetched successfully", users: users })
    } catch(err) {
        res.status(500).json({ message: "Failed to fetch users", error: err.message })
    }
} 