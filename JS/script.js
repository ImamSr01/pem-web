// =========================================================
// Pempek Selam Wong Kito (WONG KITO)
// Kode JavaScript sederhana untuk Katalog, Keranjang,
// Menu Glass (Home, Request, Location), dan WhatsApp.
// =========================================================

const NOMOR_WHATSAPP = "6283117472113";

// Daftar produk Pempek & Oleh-Oleh Khas Palembang
const daftarProduk = [
  {
    id: 1,
    nama: "Pempek Kapal Selam",
    kategori: "pempek",
    harga: 28000,
    satuan: "per porsi",
    deskripsi: "Pempek besar berisi satu butir telur ayam utuh, disajikan hangat dengan kuah cuko kental dan timun.",
    gambar: "asset/pempek-kapal-selam.jpg"
  },
  {
    id: 2,
    nama: "Pempek Lenjer Besar",
    kategori: "pempek",
    harga: 22000,
    satuan: "per porsi",
    deskripsi: "Bentuk silinder klasik dari ikan tenggiri murni, tekstur kenyal dan gurih, mudah dipotong sesuai selera.",
    gambar: "asset/pempek-lenjer.jpg"
  },
  {
    id: 3,
    nama: "Pempek Adaan",
    kategori: "pempek",
    harga: 12000,
    satuan: "isi 2 pcs",
    deskripsi: "Pempek bulat berbahan ikan tenggiri, santan, bawang merah, dan daun bawang yang digoreng langsung.",
    gambar: "asset/pempek-adaan.jpg"
  },
  {
    id: 4,
    nama: "Pempek Kulit",
    kategori: "pempek",
    harga: 12000,
    satuan: "isi 2 pcs",
    deskripsi: "Menggunakan bagian kulit ikan tenggiri pilihan sehingga garing di luar dengan rasa gurih yang kuat.",
    gambar: "asset/pempek-kulit.jpg"
  },
  {
    id: 5,
    nama: "Pempek Keriting",
    kategori: "pempek",
    harga: 14000,
    satuan: "isi 2 pcs",
    deskripsi: "Adonan ikan dicetak menyerupai gulungan mi halus, empuk, dan cepat menyerap kuah cuko.",
    gambar: "asset/pempek-keriting.jpg"
  },
  {
    id: 6,
    nama: "Pempek Pistel",
    kategori: "pempek",
    harga: 14000,
    satuan: "isi 2 pcs",
    deskripsi: "Pempek berbentuk pastel berisi tumisan pepaya muda parut dengan bumbu gurih manis khas Palembang.",
    gambar: "asset/pempek-pistel.jpg"
  },
  {
    id: 7,
    nama: "Kerupuk Kemplang Panggang",
    kategori: "oleh-oleh",
    harga: 35000,
    satuan: "per bungkus",
    deskripsi: "Kerupuk ikan tenggiri yang dibakar di atas bara tanpa minyak, renyah, lengkap dengan sambal terasi.",
    gambar: "asset/kemplang-panggang.jpg"
  },
  {
    id: 8,
    nama: "Lempok Durian Asli",
    kategori: "oleh-oleh",
    harga: 45000,
    satuan: "pack 250g",
    deskripsi: "Dodol tradisional dari daging durian murni dan gula tanpa campuran tepung, lembut dan legit.",
    gambar: "asset/lempok-durian.jpg"
  },
  {
    id: 9,
    nama: "Kue Maksuba",
    kategori: "oleh-oleh",
    harga: 85000,
    satuan: "loyang mini",
    deskripsi: "Kue basah berlapis dari telur bebek, mentega, dan susu kental manis, cocok untuk suguhan dan hantaran.",
    gambar: "asset/kue-maksuba.jpg"
  },
  {
    id: 10,
    nama: "Bolu Kojo Pandan",
    kategori: "oleh-oleh",
    harga: 48000,
    satuan: "per box",
    deskripsi: "Kue hijau lembut beraroma daun pandan, suji, dan santan segar dengan bagian atas kecokelatan.",
    gambar: "asset/bolu-kojo.jpg"
  }
];

// State sederhana aplikasi
let keranjang = muatKeranjangDariStorage();
let kategoriAktif = "semua";
let kataKunciCari = "";
let toastInstance = null;

// =========================================================
// FUNGSI BANTU (FORMAT & STORAGE)
// =========================================================

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function muatKeranjangDariStorage() {
  try {
    const data = localStorage.getItem("keranjang_wong_kito");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    return [];
  }
}

function simpanKeranjangKeStorage() {
  try {
    localStorage.setItem("keranjang_wong_kito", JSON.stringify(keranjang));
  } catch (err) {
    // Abaikan jika browser membatasi localStorage
  }
}

function tampilkanNotifikasi(pesan) {
  const elemenToast = document.getElementById("toastKeranjang");
  const elemenPesan = document.getElementById("pesan-toast");
  if (!elemenToast || !elemenPesan) return;

  elemenPesan.textContent = pesan;
  if (!toastInstance && typeof bootstrap !== "undefined") {
    toastInstance = new bootstrap.Toast(elemenToast, { delay: 2200 });
  }
  if (toastInstance) {
    toastInstance.show();
  }
}

function cariJumlahDiKeranjang(idProduk) {
  const item = keranjang.find(function (produk) {
    return produk.id === idProduk;
  });
  return item ? item.jumlah : 0;
}

// =========================================================
// NAVIGASI MENU GLASS (Home, Request, Location)
// =========================================================

function gantiHalaman(namaTab) {
  const daftarTab = ["home", "request", "location"];

  daftarTab.forEach(function (tab) {
    const tombol = document.getElementById("tab-" + tab);
    const panel = document.getElementById("section-" + tab);
    const aktif = tab === namaTab;

    if (tombol) {
      tombol.classList.toggle("active", aktif);
      tombol.setAttribute("aria-selected", aktif ? "true" : "false");
    }
    if (panel) {
      panel.classList.toggle("d-none", !aktif);
    }
  });

  // Muat peta OpenStreetMap saat tab Location dibuka agar ukurannya penuh
  if (namaTab === "location") {
    const iframePeta = document.getElementById("iframe-peta-lokasi");
    if (iframePeta && !iframePeta.getAttribute("src")) {
      iframePeta.setAttribute("src", iframePeta.getAttribute("data-src"));
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================
// RENDER KATALOG PRODUK
// =========================================================

function buatTombolAksiProduk(idProduk) {
  const jumlah = cariJumlahDiKeranjang(idProduk);

  if (jumlah > 0) {
    return `
      <div class="qty-control" aria-label="Atur jumlah produk">
        <button type="button" class="qty-btn" onclick="ubahJumlah(${idProduk}, -1)" aria-label="Kurangi jumlah">-</button>
        <span class="qty-value">${jumlah} di keranjang</span>
        <button type="button" class="qty-btn" onclick="ubahJumlah(${idProduk}, 1)" aria-label="Tambah jumlah">+</button>
      </div>
    `;
  }

  return `
    <button type="button" class="btn btn-aksen w-100" onclick="tambahKeKeranjang(${idProduk})">
      Pesan Sekarang
    </button>
  `;
}

function buatKartuPempek(produk) {
  return `
    <div class="col-12 col-sm-6 col-lg-4 col-xxl-3">
      <article class="product-card">
        <div class="product-img-wrap">
          <img
            src="${produk.gambar}"
            alt="${produk.nama}"
            class="product-img"
            loading="lazy"
            onerror="this.src='asset/logo-wong-kito.jpg'"
          >
        </div>
        <div class="product-body">
          <h3 class="product-title">${produk.nama}</h3>
          <p class="product-desc">${produk.deskripsi}</p>
          <div class="product-price-row">
            <span class="product-price">${formatRupiah(produk.harga)}</span>
            <span class="product-unit">${produk.satuan}</span>
          </div>
          ${buatTombolAksiProduk(produk.id)}
        </div>
      </article>
    </div>
  `;
}

function buatKartuOlehOleh(produk) {
  return `
    <div class="col-12 col-lg-6">
      <article class="product-card-horizontal">
        <div class="product-img-wrap">
          <img
            src="${produk.gambar}"
            alt="${produk.nama}"
            class="product-img"
            loading="lazy"
            onerror="this.src='asset/logo-wong-kito.jpg'"
          >
        </div>
        <div class="product-body">
          <h3 class="product-title">${produk.nama}</h3>
          <p class="product-desc">${produk.deskripsi}</p>
          <div class="product-price-row">
            <span class="product-price">${formatRupiah(produk.harga)}</span>
            <span class="product-unit">${produk.satuan}</span>
          </div>
          ${buatTombolAksiProduk(produk.id)}
        </div>
      </article>
    </div>
  `;
}

function tampilkanProduk() {
  const wadahPempek = document.getElementById("daftar-pempek");
  const wadahOlehOleh = document.getElementById("daftar-oleh-oleh");
  const blokPempek = document.getElementById("blok-pempek");
  const blokOlehOleh = document.getElementById("blok-oleh-oleh");
  const statusLoading = document.getElementById("status-katalog-loading");
  const statusError = document.getElementById("status-katalog-error");
  const statusKosong = document.getElementById("status-katalog-kosong");

  try {
    statusLoading.classList.add("d-none");
    statusError.classList.add("d-none");

    const hasilFilter = daftarProduk.filter(function (produk) {
      const cocokKategori = kategoriAktif === "semua" || produk.kategori === kategoriAktif;
      const cocokCari =
        produk.nama.toLowerCase().includes(kataKunciCari) ||
        produk.deskripsi.toLowerCase().includes(kataKunciCari);
      return cocokKategori && cocokCari;
    });

    const listPempek = hasilFilter.filter(function (p) { return p.kategori === "pempek"; });
    const listOlehOleh = hasilFilter.filter(function (p) { return p.kategori === "oleh-oleh"; });

    // Tampilkan Empty State jika tidak ada produk yang cocok
    if (hasilFilter.length === 0) {
      blokPempek.classList.add("d-none");
      blokOlehOleh.classList.add("d-none");
      statusKosong.classList.remove("d-none");
      document.getElementById("teks-kosong-judul").textContent =
        'Menu "' + kataKunciCari + '" tidak ditemukan di katalog.';
      return;
    }

    statusKosong.classList.add("d-none");

    // Bagian Pempek
    if (listPempek.length > 0) {
      blokPempek.classList.remove("d-none");
      document.getElementById("jumlah-pempek").textContent = listPempek.length + " menu";
      wadahPempek.innerHTML = listPempek.map(buatKartuPempek).join("");
    } else {
      blokPempek.classList.add("d-none");
    }

    // Bagian Oleh-Oleh
    if (listOlehOleh.length > 0) {
      blokOlehOleh.classList.remove("d-none");
      document.getElementById("jumlah-oleh-oleh").textContent = listOlehOleh.length + " menu";
      wadahOlehOleh.innerHTML = listOlehOleh.map(buatKartuOlehOleh).join("");
    } else {
      blokOlehOleh.classList.add("d-none");
    }
  } catch (err) {
    blokPempek.classList.add("d-none");
    blokOlehOleh.classList.add("d-none");
    statusError.classList.remove("d-none");
  }
}

// =========================================================
// LOGIKA KERANJANG BELANJA
// =========================================================

function tambahKeKeranjang(idProduk) {
  const produk = daftarProduk.find(function (item) {
    return item.id === idProduk;
  });
  if (!produk) return;

  const itemAda = keranjang.find(function (item) {
    return item.id === idProduk;
  });

  if (itemAda) {
    itemAda.jumlah += 1;
  } else {
    keranjang.push({
      id: produk.id,
      nama: produk.nama,
      harga: produk.harga,
      gambar: produk.gambar,
      jumlah: 1
    });
  }

  simpanKeranjangKeStorage();
  tampilkanProduk();
  tampilkanKeranjang();
  tampilkanNotifikasi(produk.nama + " ditambahkan ke keranjang.");
}

function ubahJumlah(idProduk, perubahan) {
  const indeks = keranjang.findIndex(function (item) {
    return item.id === idProduk;
  });
  if (indeks === -1) return;

  keranjang[indeks].jumlah += perubahan;

  if (keranjang[indeks].jumlah <= 0) {
    keranjang.splice(indeks, 1);
  }

  simpanKeranjangKeStorage();
  tampilkanProduk();
  tampilkanKeranjang(true);
}

function hapusDariKeranjang(idProduk) {
  keranjang = keranjang.filter(function (item) {
    return item.id !== idProduk;
  });
  simpanKeranjangKeStorage();
  tampilkanProduk();
  tampilkanKeranjang(true);
}

function kosongkanKeranjang() {
  keranjang = [];
  simpanKeranjangKeStorage();
  tampilkanProduk();
  tampilkanKeranjang(true);
}

function tampilkanKeranjang(jagaFokusDrawer) {
  const offcanvasEl = document.getElementById("offcanvasKeranjang");
  const badgeKeranjang = document.getElementById("badge-keranjang");
  const ringkasanItem = document.getElementById("ringkasan-jumlah-item");
  const blokKosong = document.getElementById("keranjang-kosong");
  const blokBerisi = document.getElementById("keranjang-berisi");
  const footerKeranjang = document.getElementById("footer-keranjang");
  const daftarItem = document.getElementById("daftar-item-keranjang");
  const totalHargaEl = document.getElementById("total-harga-keranjang");

  const totalItem = keranjang.reduce(function (total, item) {
    return total + item.jumlah;
  }, 0);

  const totalHarga = keranjang.reduce(function (total, item) {
    return total + item.harga * item.jumlah;
  }, 0);

  // Perbarui badge di tombol Keranjang Navbar
  badgeKeranjang.textContent = totalItem;
  badgeKeranjang.classList.toggle("d-none", totalItem === 0);
  ringkasanItem.textContent = totalItem + " item dipilih";

  if (keranjang.length === 0) {
    blokKosong.classList.remove("d-none");
    blokBerisi.classList.add("d-none");
    blokBerisi.classList.remove("d-flex");
    footerKeranjang.classList.add("d-none");
  } else {
    blokKosong.classList.add("d-none");
    blokBerisi.classList.remove("d-none");
    blokBerisi.classList.add("d-flex");
    footerKeranjang.classList.remove("d-none");

    daftarItem.innerHTML = keranjang
      .map(function (item) {
        const subtotal = item.harga * item.jumlah;
        return `
          <div class="cart-item">
            <img src="${item.gambar}" alt="${item.nama}" class="cart-item-img" onerror="this.src='asset/logo-wong-kito.jpg'">
            <div class="cart-item-info">
              <div class="cart-item-title">${item.nama}</div>
              <div class="cart-item-price">${formatRupiah(item.harga)} x ${item.jumlah} = <strong>${formatRupiah(subtotal)}</strong></div>
              <div class="cart-item-controls">
                <div class="cart-qty-mini">
                  <button type="button" onclick="ubahJumlah(${item.id}, -1)" aria-label="Kurangi ${item.nama}">-</button>
                  <span>${item.jumlah}</span>
                  <button type="button" onclick="ubahJumlah(${item.id}, 1)" aria-label="Tambah ${item.nama}">+</button>
                </div>
                <button type="button" class="btn-hapus-item" onclick="hapusDariKeranjang(${item.id})" aria-label="Hapus ${item.nama} dari keranjang">
                  <i class="bi bi-trash" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    totalHargaEl.textContent = formatRupiah(totalHarga);
  }

  // Jaga fokus tetap di dalam laci keranjang agar tombol Escape selalu berfungsi
  if (jagaFokusDrawer && offcanvasEl && offcanvasEl.classList.contains("show")) {
    offcanvasEl.focus();
  }
}

// =========================================================
// KIRIM PESANAN & REQUEST KE WHATSAPP
// =========================================================

function bayarViaWhatsApp() {
  if (keranjang.length === 0) return;

  const namaPemesan = document.getElementById("checkout-nama").value.trim();
  const catatan = document.getElementById("checkout-catatan").value.trim();

  let totalHarga = 0;
  const barisPesanan = keranjang.map(function (item, indeks) {
    const subtotal = item.harga * item.jumlah;
    totalHarga += subtotal;
    return (
      (indeks + 1) + ". " + item.nama +
      " (" + item.jumlah + "x " + formatRupiah(item.harga) + ") = " + formatRupiah(subtotal)
    );
  });

  const barisPesan = [
    "Halo Pempek Selam Wong Kito (WONG KITO),",
    "Saya ingin memesan menu berikut:",
    "",
    barisPesanan.join("\n"),
    "",
    "Total Harga: " + formatRupiah(totalHarga)
  ];

  if (namaPemesan) {
    barisPesan.push("Nama Pemesan: " + namaPemesan);
  }
  if (catatan) {
    barisPesan.push("Catatan: " + catatan);
  }
  barisPesan.push("", "Mohon info total ongkir dan detail pembayarannya. Terima kasih.");

  const urlWhatsApp = "https://wa.me/" + NOMOR_WHATSAPP + "?text=" + encodeURIComponent(barisPesan.join("\n"));
  window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
}

function kirimRequestWhatsApp(event) {
  event.preventDefault();

  const inputNama = document.getElementById("req-nama");
  const inputMenu = document.getElementById("req-menu");
  const inputJumlah = document.getElementById("req-jumlah");
  const inputTanggal = document.getElementById("req-tanggal");
  const inputCatatan = document.getElementById("req-catatan");
  const alertError = document.getElementById("alert-request-error");
  const alertSukses = document.getElementById("alert-request-sukses");

  const nama = inputNama.value.trim();
  const menu = inputMenu.value.trim();
  const jumlah = parseInt(inputJumlah.value, 10);

  let valid = true;

  if (!nama) {
    inputNama.classList.add("is-invalid");
    valid = false;
  } else {
    inputNama.classList.remove("is-invalid");
  }

  if (!menu) {
    inputMenu.classList.add("is-invalid");
    valid = false;
  } else {
    inputMenu.classList.remove("is-invalid");
  }

  if (isNaN(jumlah) || jumlah < 1) {
    inputJumlah.classList.add("is-invalid");
    valid = false;
  } else {
    inputJumlah.classList.remove("is-invalid");
  }

  if (!valid) {
    alertError.classList.remove("d-none");
    alertSukses.classList.add("d-none");
    return;
  }

  alertError.classList.add("d-none");

  const barisPesan = [
    "Halo Pempek Selam Wong Kito (WONG KITO),",
    "Saya ingin mengajukan Request Menu yang belum ada di katalog Home:",
    "",
    "Nama: " + nama,
    "Menu yang Diminta: " + menu,
    "Jumlah / Porsi: " + jumlah
  ];

  if (inputTanggal.value) {
    barisPesan.push("Perkiraan Tanggal: " + inputTanggal.value);
  }
  if (inputCatatan.value.trim()) {
    barisPesan.push("Catatan: " + inputCatatan.value.trim());
  }
  barisPesan.push("", "Apakah menu tersebut bisa dibuatkan? Terima kasih.");

  const urlWhatsApp = "https://wa.me/" + NOMOR_WHATSAPP + "?text=" + encodeURIComponent(barisPesan.join("\n"));
  window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
  alertSukses.classList.remove("d-none");
}

// =========================================================
// INISIALISASI EVENT LISTENER SAAT HALAMAN SIAP
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  // 1. Klik tombol Menu Glass (Home, Request, Location)
  document.querySelectorAll(".menu-glass-btn").forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      const targetTab = tombol.getAttribute("data-tab");
      gantiHalaman(targetTab);
    });
  });

  // 2. Klik logo di Navbar kembali ke Home
  document.getElementById("btn-logo-home").addEventListener("click", function (event) {
    event.preventDefault();
    gantiHalaman("home");
  });

  // 3. Tombol cepat menuju tab Request
  document.getElementById("btn-hero-request").addEventListener("click", function () {
    gantiHalaman("request");
  });
  document.getElementById("btn-kosong-ke-request").addEventListener("click", function () {
    gantiHalaman("request");
  });

  // 4. Filter kategori produk
  document.querySelectorAll(".btn-filter").forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      document.querySelectorAll(".btn-filter").forEach(function (btn) {
        btn.classList.remove("active");
      });
      tombol.classList.add("active");
      kategoriAktif = tombol.getAttribute("data-kategori");
      tampilkanProduk();
    });
  });

  // 5. Pencarian produk
  const inputCari = document.getElementById("input-cari-produk");
  inputCari.addEventListener("input", function () {
    kataKunciCari = inputCari.value.trim().toLowerCase();
    tampilkanProduk();
  });

  // 6. Reset pencarian & muat ulang menu
  document.getElementById("btn-reset-pencarian").addEventListener("click", function () {
    kataKunciCari = "";
    kategoriAktif = "semua";
    inputCari.value = "";
    document.querySelectorAll(".btn-filter").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-kategori") === "semua");
    });
    tampilkanProduk();
  });

  document.getElementById("btn-muat-ulang-menu").addEventListener("click", function () {
    tampilkanProduk();
  });

  // 7. Tombol di dalam Keranjang
  document.getElementById("btn-bayar-wa").addEventListener("click", bayarViaWhatsApp);
  document.getElementById("btn-kosongkan-keranjang").addEventListener("click", kosongkanKeranjang);
  document.getElementById("btn-keranjang-ke-home").addEventListener("click", function () {
    const offcanvasEl = document.getElementById("offcanvasKeranjang");
    const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
    if (offcanvas) offcanvas.hide();
    gantiHalaman("home");
  });

  // 8. Submit Form Request Menu
  document.getElementById("form-request-menu").addEventListener("submit", kirimRequestWhatsApp);

  // 9. Tampilkan katalog dan keranjang saat pertama kali dibuka
  tampilkanProduk();
  tampilkanKeranjang(false);
});
