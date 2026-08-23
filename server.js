import express from "express";

const app = express()
const PORT= 3000

app.use(express.json())
app.use(express.urlencoded({limit:"10MB"}))

app.get("/data", (req,res) => {
    const data= {
        message: "Dummy data",
        accountId: "Dummy id",
        amount: "Dummy amount"
    }

    res.status(200).json(data)
})




app.listen(PORT,() => {
    console.log(`server is running on ${PORT} .....`)
})