import express from "express";

const app = express()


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
        {name:"alex", gender:"male"},
        {name:"sam", gender:"N/A"}
    ]

    res.json(names)
})

export default app