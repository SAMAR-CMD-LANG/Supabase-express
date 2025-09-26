import express from "express"
import { supabase } from "./db.js"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.get("/users", async (req, res) => {
    try {
        const { data, error } = await supabase.from("users").select("*")
        if (error) throw error
        res.json(data)
    } catch (err) {
        console.error("Error fetching users:", err.message)
        res.status(500).json({ error: "Database read failed" })
    }
})

app.post("/users", async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ error: "Name, email and password are required" })
        }
        const { data, error } = await supabase
            .from("users")
            .insert([{ name, email, password }])
            .select()
        if (error) throw error
        res.status(201).json(data[0])
    } catch (err) {
        console.error("Error inserting users:", err)
        console.error("Full error details:", JSON.stringify(err, null, 2))
        res.status(500).json({ error: "Database write failed", details: err.message })
    }
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
