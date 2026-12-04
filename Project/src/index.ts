import * as readlineSync from "readline-sync";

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
            console.log("Tambah Mahasiswa");
            break;

        case "2":
            console.log("Lihat Mahasiswa");
            break;
            
        case "3":
            console.log("Cari Mahasiswa");
            break;
            
        case "4":
            console.log("Update Mahasiswa");
            break;
            
        case "5":
            console.log("Hapus Mahasiswa");
            break;

        case "6":
            console.log("Terima kasih! Program selesai.");
            berjalan = false;
            break;

        default:
            console.log("Pilihan tidak tersedia!");
    }
}