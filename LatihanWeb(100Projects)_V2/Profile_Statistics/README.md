# Profile Statistics Counter

Proyek web sederhana berbasis **HTML, CSS, dan JavaScript** yang menampilkan statistik profil seperti pengalaman kerja, jumlah website yang telah dibuat, dan aplikasi yang telah dikembangkan dengan **animasi penghitung angka otomatis (Animated Counter)**.

---

## 🚀 Fitur Utama

- **Animasi Counter:** Angka statistik akan bertambah secara bertahap dari `0` hingga mencapai target yang ditentukan[cite: 1, 2].
- **Tata Letak Fleksibel:** Menggunakan Flexbox CSS untuk memastikan tampilan kartu statistik sejajar secara rapi.
- **Kustomisasi Mudah:** Target angka dan kecepatan animasi dapat disesuaikan dengan mudah melalui file JavaScript.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5:** Struktur utama untuk menampilkan kartu statistik dan ikon.
- **CSS3:** Mengatur tampilan visual, seperti tata letak Flexbox, warna latar belakang, batas (*dotted border*), dan *font style*.
- **JavaScript (Vanilla JS):** Menangani logika animasi penghitung angka (*counter*) dengan fungsi `updateNumber()` dan `setTimeout()`.

---

## 📂 Struktur File

```text
.
├── Index.html     # File HTML utama (struktur halaman)
├── styles.css     # File CSS untuk styling dan tata letak
├── script.js      # Logika animasi penghitung angka dalam JavaScript
└── icon/          # Folder tempat ikon SVG disimpan
    ├── briefcase.svg
    ├── site-alt.svg
    └── apple.svg