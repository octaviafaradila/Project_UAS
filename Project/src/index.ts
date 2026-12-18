import * as readlineSync from "readline-sync";

// Struktur data mahasiswa
interface Mahasiswa {
    nim: string;
    nama: string;
    umur: number;
    jurusan: string;
    nilaiSemester: number[];
    ipk: number;
}

// Data awal mahasiswa (seed data)
let dataList: Mahasiswa[] = [
    {
        nim: "101",
        nama: "Mark",
        umur: 19,
        jurusan: "Teknologi Informasi",
        nilaiSemester: [3.50, 3.75, 3.80],
        ipk: hitungIPK([3.50, 3.75, 3.80])
    },
    {
        nim: "102",
        nama: "Hanbin",
        umur: 20,
        jurusan: "Teknologi Informasi",
        nilaiSemester: [3.20, 3.40, 3.60],
        ipk: hitungIPK([3.20, 3.40, 3.60])
    },
    {
        nim: "103",
        nama: "Aura",
        umur: 19,
        jurusan: "Sistem Informasi",
        nilaiSemester: [3.80, 3.90, 3.75],
        ipk: hitungIPK([3.80, 3.90, 3.75])
    },
    {
        nim: "104",
        nama: "James",
        umur: 21,
        jurusan: "Teknologi Informasi",
        nilaiSemester: [3.60, 3.70, 3.85],
        ipk: hitungIPK([3.60, 3.70, 3.85])
    },
    {
        nim: "105",
        nama: "Lucas",
        umur: 20,
        jurusan: "Sistem Informasi",
        nilaiSemester: [3.30, 3.50, 3.65],
        ipk: hitungIPK([3.30, 3.50, 3.65])
    }
];

// Fungsi untuk menghitung IPK mahasiswa
function hitungIPK(nilaiSemester: number[]): number {
    if (nilaiSemester.length === 0) {
        return 0;
    }

    let totalNilai = 0;

    for (const nilai of nilaiSemester) {
        totalNilai += nilai;
    }

    const jumlahSemester = nilaiSemester.length;
    const ipk = totalNilai / jumlahSemester;
    
    return Number(ipk.toFixed(2));
}

// Fungsi untuk menampilkan ringkasan akademik mahasiswa
function ringkasanAkademik(): void {
    console.log("\n========== RINGKASAN AKADEMIK ==========");

    // Memeriksa apakah data mahasiswa tersedia
    if (dataList.length === 0) {
        console.log("Belum ada data mahasiswa!");
        return;
    }

    let totalIPK = 0;
    let ipkTertinggi = dataList[0]?.ipk ?? 0;
    let ipkTerendah = dataList[0]?.ipk ?? 0;
    let jumlahIPKTinggi = 0;
    let totalSemester = 0;
    let kategoriAkademik = "";

    // Menghitung statistik seluruh mahasiswa
    for (const mahasiswa of dataList) {
        totalIPK += mahasiswa.ipk;
        totalSemester += mahasiswa.nilaiSemester.length;

        if (mahasiswa.ipk > ipkTertinggi) {
            ipkTertinggi = mahasiswa.ipk;
        }

        if (mahasiswa.ipk < ipkTerendah) {
            ipkTerendah = mahasiswa.ipk;
        }

        if (mahasiswa.ipk >= 3.50) {
    jumlahIPKTinggi += 1;
}

// Menentukan kategori akademik menggunakan percabangan bersarang
if (mahasiswa.ipk >= 3.00) {
    if (mahasiswa.ipk >= 3.50) {
        if (mahasiswa.ipk >= 3.75) {
            kategoriAkademik = "Sangat Memuaskan";
        } else {
            kategoriAkademik = "Memuaskan";
        }
    } else {
        kategoriAkademik = "Cukup";
    }
} else {
    kategoriAkademik = "Perlu Peningkatan";
}
console.log(
    `Kategori ${mahasiswa.nama}: ${kategoriAkademik}`
);
    }
    

    // Menghitung rata-rata IPK
    totalIPK /= dataList.length;

    // Menghitung selisih IPK tertinggi dan terendah
    let selisihIPK = ipkTertinggi;
    selisihIPK -= ipkTerendah;
    // Menghitung jumlah mahasiswa dengan IPK di bawah 3.50
    const jumlahIPKDiBawah = dataList.length - jumlahIPKTinggi;

    // Menghitung total IPK maksimal seluruh mahasiswa
    const totalIPKMaksimal = dataList.length * 4;

    // Menghitung persentase mahasiswa dengan IPK minimal 3.50
    let persentaseIPK = jumlahIPKTinggi;
    persentaseIPK *= 100;
    persentaseIPK /= dataList.length;

    // Memeriksa jumlah semester ganjil atau genap
    const jenisSemester =
        totalSemester % 2 === 0 ? "Genap" : "Ganjil";

    // Menampilkan hasil ringkasan
    console.log(`IPK di bawah 3.50: ${jumlahIPKDiBawah}`);
    console.log(`Total IPK Maksimal: ${totalIPKMaksimal}`);
    console.log(`Jumlah Mahasiswa : ${dataList.length}`);
    console.log(`Rata-rata IPK    : ${totalIPK.toFixed(2)}`);
    console.log(`IPK Tertinggi    : ${ipkTertinggi}`);
    console.log(`IPK Terendah     : ${ipkTerendah}`);
    console.log(`Selisih IPK      : ${selisihIPK.toFixed(2)}`);
    console.log(`IPK Minimal 3.50 : ${persentaseIPK.toFixed(2)}%`);
    console.log(`Total Semester   : ${totalSemester}`);
    console.log(`Jenis Semester   : ${jenisSemester}`);
}


// 1. MENU UTAMA


let berjalan: boolean = true;

while (berjalan) {

    console.log("\n" + "=".repeat(40));
    console.log("          SISTEM DATA MAHASISWA");
    console.log("=".repeat(40));

    console.log("\n1. Tambah Mahasiswa");
    console.log("2. Lihat Mahasiswa");
    console.log("3. Cari Mahasiswa");
    console.log("4. Update Mahasiswa");
    console.log("5. Hapus Mahasiswa");
    console.log("6. Ringkasan Akademik");
    console.log("7. Keluar");

    const choice = readlineSync.question(
        "Pilih yang anda perlukan (1-7) : "
    );

    switch (choice) {

        case "1":
            tambahMahasiswa(dataList);
            break;

        case "2":
            lihatMahasiswa(dataList);
            break;
            
        case "3":
            cariMahasiswa(dataList);
            break;
            
        case "4":
            updateMahasiswa(dataList);
            break;
            
        case "5":
            hapusMahasiswa(dataList);
            break;

        case "6":
            ringkasanAkademik();
            break;

        case "7":
            console.log("\nTerima kasih telah menggunakan Sistem Data Mahasiswa");
            console.log("Program selesai.");
            berjalan = false;
            break;
            

        default:
            console.log("Pilihan tidak tersedia!");
    }
}



// 2. TAMBAH MAHASISWA


function tambahMahasiswa(dataList: Mahasiswa[]): void {
    console.log("\n========== TAMBAH MAHASISWA ==========");

    const nim = readlineSync.question("NIM (3 digit) : ");

    if (!/^\d{3}$/.test(nim)) {
        console.log("NIM harus terdiri dari 3 digit angka!");
        return;
    }

    const nimAda = dataList.some(mhs => mhs.nim === nim);

    if (nimAda) {
        console.log("NIM sudah digunakan!");
        return;
    }

    const nama = readlineSync.question("Nama : ").trim();

    if (nama === "") {
        console.log("Nama tidak boleh kosong!");
        return;
    }

    const umur = readlineSync.question("Umur : ");

    if (!/^\d+$/.test(umur) || Number(umur) <= 0) {
        console.log("Umur harus berupa angka positif!");
        return;
    }

    const jurusan = readlineSync.question("Jurusan : ").trim();

    if (jurusan === "") {
        console.log("Jurusan tidak boleh kosong!");
        return;
    }

    const jumlahSemester = readlineSync.question(
        "Jumlah semester : "
    );

    if (!/^\d+$/.test(jumlahSemester) || Number(jumlahSemester) <= 0) {
        console.log("Jumlah semester harus berupa angka positif!");
        return;
    }

    const nilaiSemester: number[] = [];

    for (let i = 0; i < Number(jumlahSemester); i++) {
        const inputNilai = readlineSync.question(
            `Nilai IPK semester ${i + 1} (0-4) : `
        );

        const nilai = Number(inputNilai);

        if (inputNilai.trim() === "" || isNaN(nilai) || nilai < 0 || nilai > 4) {
            console.log("Nilai IPK harus berada antara 0 sampai 4!");
            return;
        }

        nilaiSemester.push(nilai);
    }

    const ipk = hitungIPK(nilaiSemester);

    const dataMahasiswa: Mahasiswa = {
        nim,
        nama,
        umur: Number(umur),
        jurusan,
        nilaiSemester,
        ipk
    };

    dataList.push(dataMahasiswa);

    console.log("Data mahasiswa berhasil ditambahkan!");
    console.log(`IPK mahasiswa: ${ipk}`);
}

// 3. LIHAT MAHASISWA

function lihatMahasiswa(dataList: Mahasiswa[]): void {
    console.log("\n========== LIHAT MAHASISWA ==========");

    // Memeriksa apakah data mahasiswa kosong
    if (dataList.length === 0) {
        console.log("Data tidak ditemukan!");
        return;
    }

    // Menampilkan judul tabel
    console.log(
        `\n${"NIM".padEnd(9)}${"Nama".padEnd(15)}${"Umur".padEnd(7)}${"Jurusan".padEnd(25)}${"IPK"}`
    );

    console.log("=".repeat(65));

    // Menampilkan seluruh data menggunakan perulangan
    for (const mhs of dataList) {
        console.log(
            `${mhs.nim.padEnd(9)}${mhs.nama.padEnd(15)}${String(mhs.umur).padEnd(7)}${mhs.jurusan.padEnd(25)}${mhs.ipk}`
        );
    }
}

// 4. CARI MAHASISWA

function cariMahasiswa(dataList: Mahasiswa[]): void {
    console.log("\n========== CARI MAHASISWA ==========");

    // Meminta kata kunci pencarian
    const keyword = readlineSync.question(
        "Masukkan kata kunci (NIM, Nama, atau Jurusan): "
    ).trim().toLowerCase();

    // Memeriksa kata kunci
    if (keyword === "") {
        console.log("Kata kunci tidak boleh kosong!");
        return;
    }

    // Meminta rentang IPK
    const ipkMinimum = Number(
        readlineSync.question("Masukkan IPK minimum (0-4): ")
    );

    const ipkMaksimum = Number(
        readlineSync.question("Masukkan IPK maksimum (0-4): ")
    );

    // Memvalidasi rentang IPK
    if (
        isNaN(ipkMinimum) ||
        isNaN(ipkMaksimum) ||
        ipkMinimum < 0 ||
        ipkMaksimum > 4 ||
        ipkMinimum > ipkMaksimum
    ) {
        console.log("Rentang IPK tidak valid!");
        return;
    }

    // Mencari mahasiswa berdasarkan kata kunci dan rentang IPK
    const hasilPencarian = dataList.filter(mhs => {
        const cocokKeyword =
            mhs.nim.toLowerCase().includes(keyword) ||
            mhs.nama.toLowerCase().includes(keyword) ||
            mhs.jurusan.toLowerCase().includes(keyword);

        const cocokIPK =
            mhs.ipk >= ipkMinimum && mhs.ipk <= ipkMaksimum;

        return cocokKeyword && cocokIPK;
    });

    // Menampilkan hasil pencarian
    if (hasilPencarian.length > 0) {
        console.log("\nData Mahasiswa Ditemukan!");

        for (const mahasiswa of hasilPencarian) {
            console.log("--------------------------------");
            console.log(`NIM           : ${mahasiswa.nim}`);
            console.log(`Nama          : ${mahasiswa.nama}`);
            console.log(`Umur          : ${mahasiswa.umur}`);
            console.log(`Jurusan       : ${mahasiswa.jurusan}`);
            console.log(`Nilai Semester: ${mahasiswa.nilaiSemester.join(", ")}`);
            console.log(`IPK           : ${mahasiswa.ipk}`);
        }
    } else {
        console.log("Data mahasiswa tidak ditemukan!");
    }
}



// 5. UPDATE MAHASISWA


function updateMahasiswa(dataList: Mahasiswa[]): void {
    console.log("\n========== UPDATE MAHASISWA ==========");

    // Memeriksa ketersediaan data
    if (dataList.length === 0) {
        console.log("Data mahasiswa belum tersedia!");
        return;
    }

    // Mencari mahasiswa berdasarkan NIM
    const nim = readlineSync.question("Masukkan NIM mahasiswa: ");

    const index = dataList.findIndex((mhs) => mhs.nim === nim);

    if (index === -1) {
        console.log("Mahasiswa tidak ditemukan!");
        return;
    }

    const mahasiswa = dataList[index];

    if (!mahasiswa) {
        console.log("Data mahasiswa tidak ditemukan!");
        return;
    }

    console.log("\nData mahasiswa ditemukan!");
    console.log(`Nama lama    : ${mahasiswa.nama}`);
    console.log(`Umur lama    : ${mahasiswa.umur}`);
    console.log(`Jurusan lama : ${mahasiswa.jurusan}`);

    // Meminta data baru
    const namaBaru = readlineSync.question("Masukkan nama baru: ").trim();
    const inputUmur = readlineSync.question("Masukkan umur baru: ").trim();
    const umurBaru = Number(inputUmur);
    const jurusanBaru = readlineSync.question("Masukkan jurusan baru: ").trim();

    // Memvalidasi seluruh input
    if (
        namaBaru === "" ||
        inputUmur === "" ||
        isNaN(umurBaru) ||
        umurBaru <= 0 ||
        jurusanBaru === ""
    ) {
        console.log("Data baru tidak valid! Periksa kembali input Anda.");
        return;
    }

    // Memperbarui data mahasiswa
    mahasiswa.nama = namaBaru;
    mahasiswa.umur = umurBaru;
    mahasiswa.jurusan = jurusanBaru;

    console.log("\nData mahasiswa berhasil diperbarui!");
    console.log(`NIM          : ${mahasiswa.nim}`);
    console.log(`Nama         : ${mahasiswa.nama}`);
    console.log(`Umur         : ${mahasiswa.umur}`);
    console.log(`Jurusan      : ${mahasiswa.jurusan}`);
    console.log(`IPK          : ${mahasiswa.ipk}`);
}



// 6. HAPUS MAHASISWA

function hapusMahasiswa(dataList: Mahasiswa[]): void {
    console.log("\n========== HAPUS MAHASISWA ==========");

    const searchNim = readlineSync.question(
        "Masukkan NIM yang ingin dihapus : "
    );

    const index = dataList.findIndex(
        mhs => mhs.nim === searchNim
    );

    if (index === -1) {
        console.log("Data mahasiswa tidak ditemukan!");
        return;
    }

    const mahasiswa = dataList[index];

    if (mahasiswa === undefined) {
        console.log("Data mahasiswa tidak ditemukan!");
        return;
    }

    console.log("\nData mahasiswa ditemukan!");
    console.log(`NIM : ${mahasiswa.nim}`);
    console.log(`Nama : ${mahasiswa.nama}`);

    const konfirmasi = readlineSync.question(
        "Yakin ingin menghapus data ini? (y/n) : "
    );

    if (konfirmasi.toLowerCase() !== "y") {
    console.log("Penghapusan dibatalkan!");
    return;
}

dataList.splice(index, 1);
console.log("Data mahasiswa berhasil dihapus!");
}
