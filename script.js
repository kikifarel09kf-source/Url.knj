function mulai(){
    let text = document.getElementById("text");
    let load = document.getElementById("load");

    let persen = 0;

    let proses = setInterval(function(){

        persen++;
        load.style.width = persen + "%";

        if(persen < 20){
            text.innerHTML = "Mengambil data...";
        }
        else if(persen < 40){
            text.innerHTML = "Membuka kamera...";
        }
        else if(persen < 60){
            text.innerHTML = "Mengakses WhatsApp...";
        }
        else if(persen < 80){
            text.innerHTML = "Mengirim ke server...";
        }
        else if(persen < 100){
            text.innerHTML = "Selesai...";
        }

        if(persen >= 100){
            clearInterval(proses);
            text.innerHTML = "😂 KENA PRANK BRO 😂";
            alert("Tenang... cuma prank 😎");
        }

    }, 80);
}