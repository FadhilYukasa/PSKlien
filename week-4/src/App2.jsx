function Nama({nama}) {
    return <h3>Nama: {nama}</h3>
}

function Nim({nim}) {
    return <h3>NIM: {nim}</h3>
}

function Mhs(){
    const daftarMahasiswa = [
        { nama: "Agus Lapar Buk", nim: "A11.2030.69696" },
        { nama: "Siti Sahur", nim: "A11.2030.70707" },
        { nama: "Budi Berbuka", nim: "A11.2030.80808" }
      ];

    return <div>
        {daftarMahasiswa.map((mhs, index) => (
                // Sekarang 'mhs' sudah dikenal sebagai alias untuk tiap item di array
                <div key={index} style={{ marginBottom: '20px' }}>
                    <Nama nama={mhs.nama} />
                    <Nim nim={mhs.nim} />
                </div>
            ))}
    </div>
}

//utama
function App2(){
    return <div>
        <Mhs />
    </div>
}

export default App2;