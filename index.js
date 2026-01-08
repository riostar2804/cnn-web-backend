const express = require('express')
const cors = require('cors')
const app = express()

app.use(express.json())
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST']
}))
const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
    res.send("Server Ready")
})
app.post('/login', (req, res) => {
    const {email, password} = req.body;
    console.log("Received:", email, password);

    if (password === "rio") {
        res.json({ status: "success", message: "Login Success"})
    } else {
        res.json({ status: "error", message: "Wrong Password"})
    }

})
app.listen(PORT, () => {
    console.log('Server running ' + PORT);
})
