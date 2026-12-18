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

    const ipk = totalNilai / nilaiSemester.length;

    return Number(ipk.toFixed(2));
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
    console.log("6. Keluar");

    const choice = readlineSync.question(
        "Pilih yang anda perlukan (1-6) : "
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
            console.log("\nTerima kasih telah menggunakan Sistem Data Mahasiswa");
            console.log("program selesai.");
            process.exit(0);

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

    // Meminta NIM yang ingin dicari
    const searchNim = readlineSync.question("Masukkan NIM yang dicari : ");

    // Mencari data mahasiswa menggunakan find
    const mahasiswa = dataList.find(
        mhs => mhs.nim === searchNim
    );

    // Memeriksa apakah data ditemukan
    if (mahasiswa !== undefined) {
        console.log("\nData Mahasiswa Ditemukan!");
        console.log(`NIM           : ${mahasiswa.nim}`);
        console.log(`Nama          : ${mahasiswa.nama}`);
        console.log(`Umur          : ${mahasiswa.umur}`);
        console.log(`Jurusan       : ${mahasiswa.jurusan}`);
        console.log(`Nilai Semester: ${mahasiswa.nilaiSemester.join(", ")}`);
        console.log(`IPK           : ${mahasiswa.ipk}`);
    } else {
        console.log("Data mahasiswa tidak ditemukan!");
    }
}


// 5. UPDATE MAHASISWA

function updateMahasiswa(dataList: Mahasiswa[]): void {
    console.log("\n========== UPDATE MAHASISWA ==========");

    if (dataList.length === 0) {
        console.log("Data mahasiswa belum tersedia!");
        return;
    }

    const nim = readlineSync.question("Masukkan NIM mahasiswa: ");

    const index = dataList.findIndex((mhs) => mhs.nim === nim);

    if (index === -1) {
        console.log("Mahasiswa tidak ditemukan!");
        return;
    }

    console.log("Data mahasiswa ditemukan!");

    const namaBaru = readlineSync.question("Masukkan nama baru: ");
    const umurBaru = Number(readlineSync.question("Masukkan umur baru: "));
    const jurusanBaru = readlineSync.question("Masukkan jurusan baru: ");

    const mahasiswa = dataList[index];

if (!mahasiswa) {
    console.log("Data mahasiswa tidak ditemukan!");
    return;
}

mahasiswa.nama = namaBaru;
mahasiswa.umur = umurBaru;
mahasiswa.jurusan = jurusanBaru;;

    console.log("Data mahasiswa berhasil diperbarui!");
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

    if (konfirmasi.toLowerCase() === "y") {
        dataList.splice(index, 1);
        console.log("Data mahasiswa berhasil dihapus!");
    } else {
        console.log("Penghapusan dibatalkan!");
    }
}
