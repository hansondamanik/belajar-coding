function cekNilai() {

    let nama = document.getElementById("nama").value;
    let nilai = Number(document.getElementById("nilai").value);

    let grade;

    if(nilai >= 85){
        grade = "A";
    }else if(nilai >= 70){
        grade = "B";
    }else if(nilai >= 60){
        grade = "C";
    }else if(nilai >=50){
        grade = "D";
    }else{
        grade = "E";
    }
    document.getElementById("hasil").innerHTML =
    "Halo " + nama +
    "<br>Nilai : " + nilai +
    "<br>Grade : " + grade;
}