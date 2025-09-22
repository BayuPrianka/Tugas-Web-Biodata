var img = [
    "/gambar/pp.jpg",
    "/gambar/hikari.jpg",
    "/gambar/nozomi.jpg"
];
var nama = [
    "Dibuat Oleh",
    "Tachibana Hikari",
    "Tachibana Nozomi"
];
var keterangan = [
    "Mahasiswa Universitas Pendidikan Ganesha, Program Studi Ilmu Komputer.",
    "A student at the Highlander Railway Academy and an officer of the CCC (Central Control Center).She has outstanding talent for driving trains, and was chosen as an officer along with her twin sister Nozomi. However, Hikari is terrible at paperwork and administrative tasks. She follows her whims and does things at her own pace without worrying about what others think, which causes all kinds of incidents.",
    "A student at the Highlander Railway Academy and an officer of the CCC (Central Control Center). She has a cheerful and lively personality and doesn't worry about small details. Perhaps because of this, Nozomi often gets into trouble with her twin sister Hikari. Although she's the type to jump right into anything that looks interesting, she is very diligent when it comes to her responsibility for train operations."
];
var birth = [
    "Nama : Kadek Bayu Prianka",
    "Birthday : June 14",
    "Birthday : June 14"
];
var tinggi = [
    "NIM : 2315101037",
    "Height : 147cm",
    "Height : 147cm"
];
var hobi = [
    "Hobbies : Game, Manga, Anime, Turu",
    "Hobbies : (Stunt) Driving lessons, ant observation",
    "Hobbies : Breaking the speed record"
];
var sekolah = [
    "Cita-Cita : Orang Kaya",
    "School : Highlander Railway Academy",
    "School : Highlander Railway Academy"
];
var role = [
    "",
    "Role : Support/Middle",
    "Role : Attacker/Middle"
];
var weapon = [
    "",
    "Weapon : Handgun",
    "Weapon : Handgun"
];
var pesan = [
    "halloo",
    "Shipapapapa...",
    "ke hehehe"
]
var id = 0
var maxId = nama.length - 1;
var time = 2000;
function Next(){
    if(id < maxId){
        id = id + 1;
    }else{
        id = 0;
    }
    document.getElementById("Gambar-Utama").src = img[id];
    document.getElementById("nama").innerHTML = nama[id];
    document.getElementById("keterangan").innerHTML = keterangan[id];
    document.getElementById("birth").innerHTML = birth[id];
    document.getElementById("tinggi").innerHTML = tinggi[id];
    document.getElementById("hobi").innerHTML = hobi[id];
    document.getElementById("sekolah").innerHTML = sekolah[id];
    document.getElementById("role").innerHTML = role[id];
    document.getElementById("wpn").innerHTML = weapon[id];
    document.getElementById("isi-pesan").style.display = "none"
}
function Prev(){
    if(id > 0){
        id = id - 1;
    }else{
        id = maxId;
    }
    document.getElementById("Gambar-Utama").src = img[id];
    document.getElementById("nama").innerHTML = nama[id];
    document.getElementById("keterangan").innerHTML = keterangan[id];
    document.getElementById("birth").innerHTML = birth[id];
    document.getElementById("tinggi").innerHTML = tinggi[id];
    document.getElementById("hobi").innerHTML = hobi[id];
    document.getElementById("sekolah").innerHTML = sekolah[id];
    document.getElementById("role").innerHTML = role[id];
    document.getElementById("wpn").innerHTML = weapon[id];
    document.getElementById("isi-pesan").style.display = "none"
}
function tampilPesan() {
  document.getElementById("isi-pesan").style.display = "block";
  document.getElementById("teks-pesan").innerHTML = pesan[id];
  setTimeout(function() {
    document.getElementById("isi-pesan").style.display = "none";
  }, time);
}