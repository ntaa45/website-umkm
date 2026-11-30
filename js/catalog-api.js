
// URL file JSON produk
const DATA_URL = "./data/products.json";
// Mengambil elemen katalog
const tempatProduk = document.querySelector("#produk-dinamis");
const tempatRingkasan = document.querySelector("#produk-ringkasan");

// Menyimpan semua data produk hasil fetch
let semuaProduk = [];

// Format harga Rupiah
function formatRupiah(harga) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(harga);
}

// Menentukan status stok
function statusStok(stok) {
  if (stok > 0) {
    return {
      label: "Tersedia",
      className: "tersedia"
    };
  }

  return {
    label: "Tidak Tersedia",
    className: "tidak-tersedia"
  };
}

// Menampilkan loading state
function tampilkanLoading() {
  tempatProduk.innerHTML =
    '<p class="loading-state">Memuat produk...</p>';

  tempatRingkasan.textContent =
    "Sedang mengambil data produk.";
}

// Menampilkan empty state
function tampilkanEmpty(pesan) {
  tempatProduk.innerHTML = "";

  const elemen = document.createElement("div");
  elemen.className = "empty-state";
  elemen.textContent = pesan;

  tempatProduk.append(elemen);
}

// Menampilkan error state
function tampilkanError(pesan) {
  tempatProduk.innerHTML = "";

  const elemen = document.createElement("div");
  elemen.className = "error-state";
  elemen.textContent = pesan;

  tempatProduk.append(elemen);
  tempatRingkasan.textContent = "Produk gagal dimuat.";
}

// Membuat elemen kartu produk
function buatElemenProduk(item) {
  const kartu = document.createElement("article");
  kartu.className = "demo-product-card";

  if (item.unggulan) {
    const badge = document.createElement("span");
    badge.className = "demo-badge";
    badge.textContent = "Produk Unggulan";
    kartu.append(badge);
  }

  const judul = document.createElement("h3");
  judul.textContent = item.nama;

  const deskripsi = document.createElement("p");
  deskripsi.textContent = item.deskripsi;

  const kategori = document.createElement("p");
  kategori.textContent = "Kategori: " + item.kategori;

  const infoStok = document.createElement("p");
  infoStok.textContent = "Stok: ";

  const stok = statusStok(item.stok);
  const labelStok = document.createElement("span");
  labelStok.className = "status-stok " + stok.className;
  labelStok.textContent = stok.label;

  infoStok.append(labelStok);

  const aksi = document.createElement("div");
  aksi.className = "card-actions";

  const harga = document.createElement("strong");
  harga.textContent = formatRupiah(item.harga);

  aksi.append(harga);
  kartu.append(judul, deskripsi, kategori, infoStok, aksi);

  return kartu;
}

// Merender produk ke halaman
function renderProducts(daftarProduk) {
  tempatProduk.replaceChildren();

  if (daftarProduk.length === 0) {
    tampilkanEmpty("Belum ada produk untuk kategori ini.");
    return;
  }

  daftarProduk.forEach((item) => {
    const kartu = buatElemenProduk(item);
    tempatProduk.append(kartu);
  });

  tempatRingkasan.textContent =
    "Menampilkan " + daftarProduk.length +
    " produk dari " + semuaProduk.length +
    " total produk.";
}

// Mengintegrasikan filter kategori
function aktifkanFilter() {
  const tombolFilter = document.querySelectorAll("[data-filter]");

  tombolFilter.forEach((tombol) => {
    tombol.addEventListener("click", () => {
      tombolFilter.forEach((item) => {
        item.classList.remove("is-active");
      });

      tombol.classList.add("is-active");

      const kategori = tombol.dataset.filter;
      let hasilFilter;

      if (kategori === "Semua") {
        hasilFilter = semuaProduk;
      } else if (kategori === "Kopi") {
        hasilFilter = semuaProduk.filter((item) =>
          item.nama.toLowerCase().includes("kopi") ||
          item.nama.toLowerCase().includes("brew")
        );
      } else {
        hasilFilter = semuaProduk.filter((item) =>
          item.kategori === kategori
        );
      }

      renderProducts(hasilFilter);
    });
  });
}

// Mengambil data produk dari JSON
async function loadProducts() {
  if (!tempatProduk || !tempatRingkasan) return;

  tampilkanLoading();

  try {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(
        "HTTP Error: " + response.status
      );
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Format data produk tidak valid.");
    }

    semuaProduk = data;

    if (semuaProduk.length === 0) {
      tampilkanEmpty("Belum ada produk tersedia.");
      return;
    }

    aktifkanFilter();
    renderProducts(semuaProduk);

  } catch (error) {
    console.error("Gagal memuat produk:", error);

    tampilkanError(
      "Maaf, produk gagal dimuat. Silakan coba lagi."
    );
  }
}

// Menjalankan pengambilan data
loadProducts();
