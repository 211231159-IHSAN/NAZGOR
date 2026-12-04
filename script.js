// NAZGOR - fungsi dasar saja

// 1. Tombol garis tiga untuk membuka menu di layar HP
var tombolGaris = document.querySelector(".tombol-garis");
var daftarMenu = document.querySelector(".daftar-menu");
if (tombolGaris && daftarMenu) {
  tombolGaris.addEventListener("click", function () {
    daftarMenu.classList.toggle("buka");
  });
}

// 2. Tombol "Baca Selengkapnya"
document.querySelectorAll(".tombol-baca").forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    var isi = tombol.previousElementSibling;
    var terbuka = isi.classList.toggle("buka");
    tombol.textContent = terbuka ? "Tutup ▲" : "Baca Selengkapnya ▼";
  });
});

// 3. Kotak gambar: jika foto sudah ditaruh di folder "gambar", foto tampil.
//    Jika belum ada, kotak kosong + petunjuk nama file yang tampil.
document.querySelectorAll(".kotak-gambar img").forEach(function (foto) {
  function berhasil() { foto.parentElement.classList.add("terisi"); }
  function gagal() { foto.remove(); }
  if (foto.complete) {
    if (foto.naturalWidth > 0) { berhasil(); } else { gagal(); }
  } else {
    foto.addEventListener("load", berhasil);
    foto.addEventListener("error", gagal);
  }
});
