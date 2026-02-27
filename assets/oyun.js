
let skor = localStorage.getItem("skor") ? parseInt(localStorage.getItem("skor")) : 0;

document.getElementById("skor").innerText = "Skor: " + skor;

let butonlar = document.querySelectorAll(".butonlar");

butonlar.forEach(btn => {

  btn.addEventListener("click", () => {
    let secimim = btn.id;
    let bilgisayar = ["tas", "kagit", "makas"].at(Math.floor(Math.random() * 3));

    document.getElementById("bilgisayarHamlesi").innerText = "Bilgisayarın Hamlesi:" + bilgisayar.charAt(0).toUpperCase() + bilgisayar.slice(1);

    if (secimim === bilgisayar) {
      document.getElementById("kazanan").innerText = "Kazanan: Berabere";
    } else if ((secimim === "tas" && bilgisayar === "makas") ||
      (secimim === "kagit" && bilgisayar === "tas") ||
      (secimim === "makas" && bilgisayar === "kagit")
    ) {
      document.getElementById("kazanan").innerText = "Kazanan: Sizsiniz";
      skor += 10;
    } else {
      document.getElementById("kazanan").innerText = "Kazanan: Bilgisayar";
      skor -= 10;
    }
    document.getElementById("skor").innerText = "Skor:" + skor;
    localStorage.setItem("skor", skor);
  });

});

document.getElementById("yenidenOyna").addEventListener("click", () => {
  skor = 0;
  localStorage.setItem("skor", skor);
  document.getElementById("skor").innerText = "Skor: " + skor;
  document.getElementById("bilgisayarHamlesi").innerText = "Bilgisayar Hamlesi: " + bilgisayar;
  document.getElementById("kazanan").innerText = "Kazanan: ";
});







