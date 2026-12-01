// let raamat = {
//     pealkiri: 'Nullpunkt',
//     autor: 'Margus Karu',
//     aasta: 2010,
//
//     kirjeldus() {
//         return raamat.pealkiri + " " + raamat.autor + " " + raamat.aasta;
//     },
//
//     muudaAastat(uusAasta) {
//         raamat.aasta = uusAasta;
//     }
// };
//
// console.log(raamat.kirjeldus());
//
// raamat.muudaAastat(1919);
// console.log(raamat.kirjeldus());



//see määrab ära mis on muutujua "raamatud" sees
let raamatud = [
    { pealkiri: 'Nullpunkt', autor: 'Margus Karu', aasta: 2010 },
    { pealkiri: 'Sipsik', autor: 'Eno Raud', aasta: 1962 },
    { pealkiri: 'Kalevipoeg', autor: 'Friedrich Reinhold Kreutzwald', aasta: 1857 }
];

function raamatuKuvamine(){
let tulemus = "";
//see meetod loeb kõik raamatud konsoolis
raamatud.forEach((raamat) => {
    tulemus += `
        <p>
            <b>Pealkiri:</b> ${raamat.pealkiri}<br />
            <b>Autor:</b> ${raamat.autor}<br />
            <b>Aasta:</b> ${raamat.aasta}
        </p>
        <hr>
    `;
    });
    console.log(tulemus);
    return tulemus;
}

//see meetod arvutab mitu raamatut on raamatukogus
function Kogus(){
let kogus = 0;

for(let kogused of raamatud) {
    if (kogused.aasta > 1){
        kogus = kogus + 1;
    }
 }
console.log(kogus);
 return kogus;
}
//see meetod arvutab mitu raamatut on ilmunud pärast 2000 aastat
function Aasta(){
let arvutus = 0;

for (let raamat of raamatud) {
    if (raamat.aasta > 2000) {
        arvutus = arvutus + 1
    }
}
console.log(arvutus);
return arvutus;
}

//see meetod lisab raamatu
function lisaRaamat(raamat) {
    raamatud.push({
        pealkiri: raamat.pealkiri,
        autor: raamat.autor,
        aasta: raamat.aasta
    });
}
//see meetod eemaldab raamatu
function eemaldaRaamat(pealkiri) {
    let indeks = raamatud.findIndex(raamat => raamat.pealkiri === pealkiri);

    if (indeks !== -1) {
        raamatud.splice(indeks, 1);
    }
}

// Uue raamatu lisamine
lisaRaamat({
    pealkiri: "Kessu ja Tripp",
    autor: "Robert Vaidlo",
    aasta: 1988
});
eemaldaRaamat("Sipsik");

document.getElementById("vastus1").innerHTML = raamatuKuvamine();
document.getElementById("vastus2").innerHTML = Kogus();
document.getElementById("vastus3").innerHTML = Aasta();
document.getElementById("vastus4").innerHTML = lisaRaamat();
document.getElementById("vastus5").innerHTML = eemaldaRaamat();



