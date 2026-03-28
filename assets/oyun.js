
let skor = localStorage.getItem("skor") ?
  parseInt(localStorage.getItem("skor")) : 0;
document.getElementById("skor").innerHTML = `Toplam Skorunuz: ${skor}`;

let tasBtn = document.getElementById("tasBtn");
let kagitBtn = document.getElementById("kagitBtn");
let makasBtn = document.getElementById("makasBtn");
let kazanan = document.getElementById("kazanan");

tasBtn.addEventListener("click", function () {
  oyunBaslat("taş");
});
kagitBtn.addEventListener("click", function () {
  oyunBaslat("kağıt");
});
makasBtn.addEventListener("click", function () {
  oyunBaslat("makas");
});

let yenidenOyna = document.getElementById("yenidenOyna");
yenidenOyna.addEventListener("click", function () {

  document.getElementById("bilgisayarHamlesi").innerHTML = `Bilgisayarın Hamlesi: `;
  kazanan.innerHTML = `Kazanan: `;
  skor = 0;
  document.getElementById("skor").innerHTML = `Toplam Skorunuz: 0`;
  localStorage.setItem("skor", skor);

})


function oyunBaslat(kullaniciSecimi) {
  let rastgeleSayi = Math.floor(Math.random() * 3);
  let bilgisayarSecimi;

  if (rastgeleSayi === 0) {
    bilgisayarSecimi = "taş";
  } else if (rastgeleSayi === 1) {
    bilgisayarSecimi = "kağıt";
  } else {
    bilgisayarSecimi = "makas";
  }

  document.getElementById("bilgisayarHamlesi").innerHTML = `Bilgisayarın Hamlesi: ${bilgisayarSecimi.charAt(0).toUpperCase() + bilgisayarSecimi.slice(1).toLowerCase()}`;

  if (kullaniciSecimi === bilgisayarSecimi) {
    kazanan.innerHTML = `Kazanan: Berabere`;
  }
  else if (
    (kullaniciSecimi === "taş" && bilgisayarSecimi === "makas") ||
    (kullaniciSecimi === "kağıt" && bilgisayarSecimi === "taş") ||
    (kullaniciSecimi === "makas" && bilgisayarSecimi === "kağıt")
  ) {
    kazanan.innerHTML = `Kazanan: Sen`;
    skor += 10;
  }
  else {
    kazanan.innerHTML = `Kazanan: Bilgisayar`;
    skor -= 10;
  }

  document.getElementById("skor").innerHTML = `Toplam Skorunuz: ${skor}`;
  localStorage.setItem("skor", skor);

}






