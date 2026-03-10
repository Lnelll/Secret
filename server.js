const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/kirim", (req, res) => {

    let pesanBaru = req.body;

    let data = [];

    if (fs.existsSync("pesan.json")) {
        data = JSON.parse(fs.readFileSync("pesan.json"));
    }

    data.push(pesanBaru);

    fs.writeFileSync("pesan.json", JSON.stringify(data, null, 2));

    res.json({status:"Pesan diterima"});
});

app.listen(3000, () => {
    console.log("Server jalan di http://localhost:3000");
});
