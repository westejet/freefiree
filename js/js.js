// Fungsi untuk menangani tampilan logo dan elemen lainnya berdasarkan ukuran layar
function toggleNavClass() {
  const mobileElement = document.querySelector(".mobile");
  const desktopElement = document.querySelector(".svg-logo.desktop");
  const llgElements = document.querySelectorAll(".llg");
  const hamburder = document.querySelector(".hamburger");
  const buttonMenu = document.querySelector(".btn-order");
  const wadah = document.querySelector(".wadah");
  const windowWidth = window.innerWidth;

  // Pastikan elemen ditemukan sebelum melanjutkan
  if (!mobileElement || !desktopElement || !llgElements) {
    console.error("Beberapa elemen tidak ditemukan!");
    return;
  }

  // Cek lebar jendela dan atur tampilan elemen
  if (windowWidth <= 768) {
    // Tampilkan logo mobile dan sembunyikan logo desktop
    mobileElement.style.display = "block";
    desktopElement.style.display = "none";
    hamburder.style.display = "inline-block";
    buttonMenu.style.display = "none";
    wadah.classList.remove("ms-4");
    wadah.classList.add("ms-1");
    // Sembunyikan elemen .llg untuk tampilan mobile
    llgElements.forEach((el) => {
      el.style.display = "none";
    });
  } else {
    // Tampilkan logo desktop dan sembunyikan logo mobile
    mobileElement.style.display = "none";
    desktopElement.style.display = "block";
    hamburder.style.display = "none";
    buttonMenu.style.display = "inline-block";
    // Tampilkan elemen .llg untuk tampilan desktop
    llgElements.forEach((el) => {
      el.style.display = "inline-block";
    });
  }
}

// Menjalankan fungsi saat halaman dimuat dan saat ukuran jendela berubah
window.addEventListener("resize", toggleNavClass);
window.addEventListener("load", toggleNavClass);
