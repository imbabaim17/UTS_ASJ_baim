const express = require("express")
const cors = require("cors")
const multer = require("multer")
const Minio = require("minio")

const app = express()

app.use(cors())
app.use(express.json())

/* KONFIGURASI MINIO */

const minioClient = new Minio.Client({
endPoint: "192.168.18.181",
port: 9000,
useSSL: false,
accessKey: "minioadmin",
secretKey: "minioadmin"
})

const bucketName = "uploads"

/* MULTER */

const storage = multer.memoryStorage()
const upload = multer({ storage })

/* DATABASE SEMENTARA */

let users = []
let idCounter = 1

/* CREATE */

app.post("/users", upload.single("foto"), async (req,res)=>{

const {nama,email,status} = req.body

let fotoName = null

if(req.file){

fotoName = Date.now() + "-" + req.file.originalname

await minioClient.putObject(
bucketName,
fotoName,
req.file.buffer
)

}

const user = {
id: idCounter++,
nama,
email,
status,
foto: fotoName
}

users.push(user)

res.json(user)

})

/* READ */

app.get("/users",(req,res)=>{
res.json(users)
})

/* UPDATE */

app.put("/users/:id", upload.single("foto"), async (req,res)=>{

const id = parseInt(req.params.id)

const user = users.find(u => u.id === id)

if(!user){
return res.status(404).json({message:"Data tidak ditemukan"})
}

user.nama = req.body.nama
user.email = req.body.email
user.status = req.body.status

if(req.file){

const fotoName = Date.now() + "-" + req.file.originalname

await minioClient.putObject(
bucketName,
fotoName,
req.file.buffer
)

user.foto = fotoName

}

res.json(user)

})

/* DELETE */

app.delete("/users/:id",(req,res)=>{

const id = parseInt(req.params.id)

users = users.filter(user => user.id !== id)

res.json({message:"Data berhasil dihapus"})

})

app.listen(5000,()=>{
console.log("Server berjalan di port 5000")
})