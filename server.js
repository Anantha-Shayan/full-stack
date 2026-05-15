const express = require("express")

const app =express()

app.use(express.json())  //middleware
app.use((req,res,next)=>{
	console.log("middleware running")
	next()
	})

app.get("/", (req, res)=>{
	res.status(200).json({
	success:true
	})
})

app.post('/', (req,res)=>{
	const body = req.body
	const name= body.name

 	const message = name+" accessing api"
	console.log("post api is running")
	res.status(200).json({
	message: message
	})
	})

app.listen(3000, ()=>{
	console.log("server running on port 3000: http://localhost:3000")
})
