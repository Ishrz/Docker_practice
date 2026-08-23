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

app.get("/names", (req,res) => {
    const names=[
        {name:"alice", gender:"feamle"}, 
        {name:"alex", gender:"male"}
    ]

    res.json(names)
})




app.listen(PORT,() => {
    console.log(`server is running on ${PORT} .....`)
})