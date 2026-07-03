// 1. Variabel (Tambahkan variabel tombol reset)
const modal = document.getElementById("inputModal");
const margin = document.getElementById("inputMargin");
const hargaJual = document.getElementById("hasilHarga");
const kategori = document.getElementById("hasilKategori");
const tombol = document.getElementById("btnHitung");
const tombolReset = document.getElementById("btnReset"); // <-- Tambahkan ini

// 2. Function utama
function hitungHarga() {
  const inputHarga = Number(modal.value);
  const inputMargin = Number(margin.value);

  if (inputHarga === 0 || inputMargin === 0) {
    alert("mohon isi modal dan margin");
    return;
  }

  let keuntungan = (inputHarga * inputMargin) / 100;
  const totalHarga = inputHarga + keuntungan;
  const formatHarga = "Rp " + totalHarga.toLocaleString("id-ID");

  if (inputMargin <= 20) {
    hargaJual.textContent = formatHarga;
    kategori.textContent = "margin tipis";

  } else if (inputMargin >= 20 && inputMargin <= 50) { 
    hargaJual.textContent = formatHarga;
    kategori.textContent = "margin sehat";
  } 
  
  else if (inputMargin > 50) {
    hargaJual.textContent = formatHarga;
    kategori.textContent = "margin premium";
  }
};

// Function untuk reset otomatis
function resetForm() {
  // Mengosongkan nilai input form
  modal.value = "";
  margin.value = "";
  
  // Mengembalikan teks hasil ke kondisi awal / kosong
  hargaJual.textContent = "-";
  kategori.textContent = "-";
}

// 3. Event listener
tombol.addEventListener("click", function() {
  hitungHarga();
});

// Event listener untuk tombol reset
tombolReset.addEventListener("click", function() { // <-- Tambahkan ini
  resetForm();
});
