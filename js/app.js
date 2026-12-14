
// DATA PRODUK LUNARIA COFFEE
const produk = [
  {
    nama: "Kopi Tubruk Signature",
    kategori: "Minuman",
    harga: 18000,
    stok: 12,
    unggulan: true,
    deskripsi: "Kopi hitam dengan rasa kuat dan khas.",
    gambar: "img/5266/img/kopi-tubruk.jpg"
  },
  {
    nama: "Cold Brew Aren",
    kategori: "Minuman",
    harga: 22000,
    stok: 8,
    unggulan: true,
    deskripsi: "Kopi dingin dengan manis gula aren.",
    gambar: "img/5266/img/cold-brew.jpg"
  },
  {
    nama: "Taro Latte",
    kategori: "Minuman",
    harga: 20000,
    stok: 0,
    unggulan: false,
    deskripsi: "Minuman taro creamy dan menyegarkan.",
    gambar: "img/5266/img/taro-latte.jpg"
  },
  {
    nama: "Chicken Rice Bowl",
    kategori: "Makanan",
    harga: 25000,
    stok: 10,
    unggulan: true,
    deskripsi: "Nasi dengan ayam dan saus pilihan.",
    gambar: "img/5266/img/rice-bowl.jpg"
  },
  {
    nama: "French Fries",
    kategori: "Makanan",
    harga: 15000,
    stok: 15,
    unggulan: false,
    deskripsi: "Kentang goreng renyah.",
    gambar: "img/5266/img/french-fries.jpg"
  },
  {
    nama: "Brownies Cokelat",
    kategori: "Makanan",
    harga: 18000,
    stok: 0,
    unggulan: false,
    deskripsi: "Brownies cokelat lembut.",
    gambar: "img/5266/img/brownies.jpg"
  }
];

// FORMAT HARGA RUPIAH
const formatRupiah = (harga) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(harga);
};

// UJI FORMAT HARGA
console.log("Uji formatRupiah:");
console.log(formatRupiah(18000));
console.log(formatRupiah(25000));
console.log(formatRupiah(0));

// FUNGSI STATUS STOK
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

// UJI STATUS STOK
console.log("Uji statusStok:");
console.log(statusStok(10));
console.log(statusStok(0));
console.log(statusStok(-1));

// FUNGSI MEMBUAT KARTU PRODUK
function buatKartuProduk(item) {
  const stok = statusStok(item.stok);

  const badge = item.unggulan
    ? '<span class="demo-badge">Produk Unggulan</span>'
    : "";

  return `
    <article class="demo-product-card">
      ${badge}
      <h3>${item.nama}</h3>
      <p>${item.deskripsi}</p>
      <p>Kategori: ${item.kategori}</p>
      <p>Stok:
        <span class="status-stok ${stok.className}">
          ${stok.label}
        </span>
      </p>
      <div class="card-actions">
        <strong>${formatRupiah(item.harga)}</strong>
      </div>
    </article>
  `;
}

// UJI FUNGSI KARTU PRODUK
console.log("Uji buatKartuProduk:");
console.log(buatKartuProduk(produk[0]));

// UJI ARRAY METHODS
const hasilFilter = produk.filter(item => item.stok > 0);
console.log("Hasil filter:", hasilFilter);

const namaProduk = produk.map(item => item.nama);
console.log("Hasil map:", namaProduk);

const hasilFind = produk.find(item => item.unggulan === true);
console.log("Hasil find:", hasilFind);

// UJI FOREACH
console.log("Uji forEach:");
produk.forEach((item, index) => {
  console.log(index + 1, item.nama, item.stok);
});

// UJI CONSOLE TABLE
console.table(produk);

// MEMBUAT ELEMEN KARTU PRODUK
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

// EMPTY STATE
function buatEmptyState(kategori) {
  const pesan = document.createElement("div");
  pesan.className = "empty-state";
  pesan.textContent =
    "Belum ada produk untuk kategori " + kategori + ".";

  return pesan;
}

// RENDER KATALOG LAMA
function renderProduk(kategoriAktif = "Semua") {
  const tempatProduk = document.querySelector("#produk-dinamis");
  const tempatRingkasan = document.querySelector("#produk-ringkasan");

  if (!tempatProduk || !tempatRingkasan) return;

  let hasilFilter;

  if (kategoriAktif === "Semua") {
    hasilFilter = produk;
  } else if (kategoriAktif === "Kopi") {
    hasilFilter = produk.filter(item =>
      item.nama.toLowerCase().includes("kopi") ||
      item.nama.toLowerCase().includes("brew")
    );
  } else {
    hasilFilter = produk.filter(item =>
      item.kategori === kategoriAktif
    );
  }

  tempatProduk.replaceChildren();

  tempatRingkasan.textContent =
    "Kategori " + kategoriAktif + " menampilkan " +
    hasilFilter.length + " produk dari " +
    produk.length + " total produk.";

  if (hasilFilter.length === 0) {
    tempatProduk.append(buatEmptyState(kategoriAktif));
    return;
  }

  hasilFilter.forEach(item => {
    tempatProduk.append(buatElemenProduk(item));
  });
}

// KATALOG LAMA HANYA UNTUK HALAMAN NON-PRODUK
const halamanProduk = document.querySelector("#produk-dinamis");

if (!halamanProduk) {
  const tombolFilter = document.querySelectorAll("[data-filter]");

  tombolFilter.forEach(tombol => {
    tombol.addEventListener("click", () => {
      tombolFilter.forEach(item => {
        item.classList.remove("is-active");
      });

      tombol.classList.add("is-active");
      renderProduk(tombol.dataset.filter);
    });
  });

  renderProduk("Semua");
}


// MENAMPILKAN GALERI PRODUK
function renderGaleri() {
  const tempatGaleri = document.querySelector("#galeri-dinamis");

  if (!tempatGaleri) return;

  tempatGaleri.innerHTML = "";

  produk.forEach(item => {
    const figure = document.createElement("figure");
    figure.className = "product-card";

    const gambar = document.createElement("img");
    gambar.src = item.gambar;
    gambar.alt = item.nama;

    const caption = document.createElement("figcaption");

    const judul = document.createElement("strong");
    judul.textContent = item.nama;

    const deskripsi = document.createElement("p");
    deskripsi.textContent = item.deskripsi;

    caption.append(judul, deskripsi);
    figure.append(gambar, caption);
    tempatGaleri.append(figure);
  });
}

renderGaleri();

// HAMBURGER MENU
function aktifkanHamburger() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("#nav-menu");

  if (!menuToggle || !navMenu) return;

  function tutupMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
    navMenu.classList.remove("menu-terbuka");
  }

  menuToggle.addEventListener("click", () => {
    const menuTerbuka =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute(
      "aria-expanded",
      String(!menuTerbuka)
    );

    menuToggle.textContent = menuTerbuka ? "☰" : "✕";
    navMenu.classList.toggle("menu-terbuka", !menuTerbuka);
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", tutupMenu);
  });

  window.addEventListener("pageshow", tutupMenu);
}

aktifkanHamburger();
