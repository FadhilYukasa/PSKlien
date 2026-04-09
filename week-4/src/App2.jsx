function Nama({nama}) {
    return <h3>Nama: {nama}</h3>
}

function Nim({nim}) {
    return <h3>NIM: {nim}</h3>
}

function Mhs(){
    const mahasiswa = {
        nama: "Agus Lapar Buk",
        nim: "A11.2030.69696"
    }

    return <div>
        <Nama nama={mahasiswa.nama} />
        <Nim nim={mahasiswa.nim} />
    </div>
}

//utama
function App2(){
    return <div>
        <Mhs />
    </div>
}

export default App2;