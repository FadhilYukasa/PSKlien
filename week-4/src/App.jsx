// Komponen kecil untuk kerangka artikel
function Article(props) {
    return (
      <div style={{ 
        border: '1px solid #ccc', 
        padding: '15px', 
        marginBottom: '20px', 
        borderRadius: '8px' 
      }}>
        <h2>{props.judul}</h2>
        <p><i>Oleh: {props.penulis}</i></p>
        <p>{props.isi}</p>
      </div>
    );
  }
  
  // Komponen Utama
  function App() {
    return (
      <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
        <h1>Kumpulan Artikel Remaja Masjid</h1>
        <hr />
  
        <Article 
          judul="Keutamaan Sholat Berjamaah" 
          penulis="Admin" 
          isi="Sholat berjamaah memiliki pahala 27 derajat lebih tinggi dibandingkan sholat sendirian. Selain itu, ini adalah sarana mempererat silaturahmi."
        />
  
        <Article 
          judul="Tips Menjaga Kebersihan Masjid" 
          penulis="Tim Kebersihan" 
          isi="Menjaga kebersihan masjid adalah tanggung jawab bersama. Mulailah dari hal kecil seperti merapikan mukena dan sajadah setelah digunakan."
        />
  
        <Article 
          judul="Persiapan Ramadhan 2026" 
          penulis="Ketua Panitia" 
          isi="Mari persiapkan diri kita dengan memperbanyak puasa sunnah dan membaca Al-Qur'an menyambut bulan suci yang akan datang."
        />
      </div>
    );
  }
  
  export default App;