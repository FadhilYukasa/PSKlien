//variabel, menampung 1 data
const nim = "15288";

//variabel array, menampung multiple data tapi 1 tipe data
const list_nim = ["12222", "12355", "225553"];

// object
const mahasiswa = {
    //key: value
    //key nya ada nim nama dan status
    //key punya value masing2
    nim: "15288",
    nama: "Ailee",
    status: true,
    matkul: [
        {
            matkulID: "MK001",
            nilai: 89
        },
        {
            matkulID: "MK032",
            nilai: 70
        }
    ]
};

console.log(mahasiswa);