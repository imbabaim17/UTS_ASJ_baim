const API_URL = "http://192.168.18.181:8000/users"

const form = document.getElementById("formSiswa")

const namaInput = document.getElementById("nama")
const emailInput = document.getElementById("email")
const statusInput = document.getElementById("status")
const fotoInput = document.getElementById("foto")
const preview = document.getElementById("preview")

const tableBody = document.getElementById("dataSiswa")

const totalSiswa = document.getElementById("totalSiswa")
const totalHadir = document.getElementById("totalHadir")
const totalIzin = document.getElementById("totalIzin")
const totalSakit = document.getElementById("totalSakit")

let editId = null

async function loadData(){

const res = await fetch(API_URL)
const data = await res.json()

tableBody.innerHTML = ""

let no = 1
let hadir = 0
let izin = 0
let sakit = 0

data.forEach(user => {

if(user.status === "Hadir") hadir++
if(user.status === "Izin") izin++
if(user.status === "Sakit") sakit++

const row = document.createElement("tr")

row.innerHTML = `
<td>${no++}</td>

<td>
${user.foto ? `<img src="http://192.168.18.181:9000/uploads/${user.foto}">` : "-"}
</td>

<td>${user.nama}</td>
<td>${user.email}</td>
<td>${user.status}</td>

<td>

<button onclick="editData(${user.id},'${user.nama}','${user.email}','${user.status}')">
Edit
</button>

<button onclick="deleteData(${user.id})">
Delete
</button>

</td>
`

tableBody.appendChild(row)

})

totalSiswa.innerText = data.length
totalHadir.innerText = hadir
totalIzin.innerText = izin
totalSakit.innerText = sakit

}

function editData(id,nama,email,status){

editId = id

namaInput.value = nama
emailInput.value = email
statusInput.value = status

}

async function deleteData(id){

if(!confirm("Hapus data?")) return

await fetch(`${API_URL}/${id}`,{
method:"DELETE"
})

loadData()

}

form.addEventListener("submit", async function(e){

e.preventDefault()

const formData = new FormData()

formData.append("nama", namaInput.value)
formData.append("email", emailInput.value)
formData.append("status", statusInput.value)

if(fotoInput.files[0]){
formData.append("foto", fotoInput.files[0])
}

if(editId){

await fetch(`${API_URL}/${editId}`,{
method:"PUT",
body:formData
})

editId = null

}else{

await fetch(API_URL,{
method:"POST",
body:formData
})

}

form.reset()
preview.src = ""

loadData()

})

fotoInput.addEventListener("change",function(){

const file = this.files[0]

if(file){
preview.src = URL.createObjectURL(file)
}

})

loadData()