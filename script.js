// String 
 'Axel Arwanov Firdaus Mahaputra';
 console.log('Aku Axel Arwanov Firdaus Mahaputra'); // console.log = print
 

//  Variable

const  nama = 'Axel Arwanov Firdaus Mahaputra';

console.log(nama); // Variable menghindari repetisi
console.log(nama);
console.log(nama);
console.log(nama); 

const makananFavorit = 'Bakso'; // Variable memberi konteks (readability)
console.log(makananFavorit); 


// Peraturan penamaan variable

// 1. Tidak boleh diawali dengan angka
// 2. Tidak boleh menggunakan spasi
// 3. Tidak boleh menggunakan simbol kecuali _ dan $

const namaDepan = 'Axel';
const namaBelakang = 'Mahaputra';
const namaLengkap = 'Axel Arwanov Firdaus Mahaputra';

console.log(namaDepan);
console.log(namaBelakang);
console.log(namaLengkap);


// String Manipulation

const firstName = 'Axel';
const lastName = 'Mahaputra';
const fullName = firstName+' Arwanov Firdaus '+lastName; // Concatenation (penggabungan string)

console.log(firstName);
console.log(lastName);
console.log(fullName);

const myName = 'Axel Arwanov Firdaus Mahaputra';
const favFood = 'Bakso';

console.log('Halo namaku ' + myName + ' dan makanan favoritkua adalah ' + favFood);


// Number

const a = 10;
const b = 5;
const c = a + b; 
const d = a - b;
const e = a * b;
const f = a / b;
const g = a % b;
console.log(c);
console.log(d);
console.log(e);
console.log(f);
console.log(g);

const apel = 5000;
const pisang = 10000;
const kupon = 0.1; // Diskon 10%
const customerbeli = 3*apel + 2*pisang;

const total = customerbeli - (customerbeli * kupon);;
console.log(total);


// Boolean

const hasChildren = false; // gunakan kata kerja untuk memberi nama variable boolean
const isStudent = true;
const isWorker = false;
const canRideBike = true;
const hasPets = true;  

const isTall = true;
const canCook = false;
const hasSiblings = true;

// If statement

const hasSim = true;

if (hasSim){
    console.log('Kamu bisa mengendarai motor');
}

const hasPassport = false;

if (hasPassport){
    console.log('Kamu boleh ke luar negeri');
} else {
    console.log('Kamu tidak boleh ke luar negeri');
}

const productStock = false;

if (productStock){
    console.log('stok produk masih tersedia');
} else {
    console.log('stok produk sudah habis');
}

// comparison if statement

const isSoldout = 10;

if (isSoldout > 0){
    console.log('stok produk masih tersedia');
}

if (2 !== 1){
    console.log('2 sama dengan 1');
} else {
    console.log('2 tidak sama dengan 1');
}

if (1>1){
 console.log('1 lebih besar dari 1');   
}

console.log(10>5);
console.log(0.5<=0);

const value = 'abc' === 'abc';
const value2 = 'false' === 'true';
console.log(value);
console.log(value2);

// else if statement

const color = 'merah';

if (color === 'merah'){
    console.log('berhenti');
} else if (color === 'kunning'){
    console.log('hati hati');
} else if (color === 'hijau'){
    console.log('jalan');
} else {
    console.log('warna tidak dikenali');
}

const nilai = 78;

if (nilai < 10){
    console.log('satuan');
} else if (nilai < 100){
    console.log('puluhan');
} else if (nilai < 1000){
    console.log('ratusan');
} else {
    console.log(nilai);
}

// object

const person = {
    name: 'Axel',
    umur: 20,
    tahun: 2005,
    hasJob: false,
}

console.log(person.name + ' lahir pada tahun ' + person.tahun);

// array

const avengers = [
    'Iron Man', 
    'Black Widow', 
    'Captain America',
    'Thor'];

    console.log(avengers);
    console.log(avengers.length);
    console.log('Ada ' + avengers.length + ' anggota Avengers');
    console.log(avengers[0]);

    
    const hasThor = avengers.includes('Thor'); // includes untuk mengecek, mengembalikan nilai boolean
    console.log(hasThor);

    const usernames = ['yandy', 'dimas', 'mita'];
    console.log('Ada total ' + usernames.length + ' username');

    const newUsername = 'cindy'; 
    const pengecek = usernames.includes(newUsername);
    if(pengecek){
        console.log('username sudah digunakan');
    } else {
        console.log('username tersedia');
    }

    const makananFav = ['bakso', 'nasi goreng', 'ayam geprek'];
    console.log('makanan favoritku yang kedua adalah '+makananFavorit[1]);

    // undefined & null

    const a1 = undefined; // variabel yang belum diisi nilai
    const b1 = null; // variabel yang sudah diisi nilai tetapi nilainya kosong
    console.log(a);
    console.log(b);

    // Fuction

    function CheckNumber(number){
        if (number = 0){
            console.log('Netral');
        } else if (number < 0){
            console.log('Negatif');
        } else {
            console.log('Positif');
        }
    };

    CheckNumber(10);

    function add (a, b){
        const c = a + b;
        console.log(a+' + '+b+' = '+c);
    }

    // scope & return statement

    // global scope --> variabel yang dideklarasikan di luar fungsi, dapat diakses di mana saja dalam kode
    // block scope --> variabel yang dideklarasikan di dalam blok (seperti if statement) hanya dapat diakses di dalam blok tersebut

    // return statement

    const x = 2;
    const y = 2;

    function multiply(a, b){
        return a * b;
    }

    const tryMultiply = multiply(x, y);
    console.log(tryMultiply);

    // arrow function

    function sayBye(name){
        console.log('Bye ' + name);
    }

    const sayByeArrow = (name) => {
        console.log('Bye ' + name);
    }

    function add(a, b){
        return a + b;
    }

    const addArrow = (a, b) => {
        return a + b;
    }

    const name = 'Kanna';
    const age = 12;
    const sayAge = (name, age) => name + ' berumur ' + age + ' tahun';