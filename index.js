function chuyenDoi() {
    let a = document.getElementById('currency1').value;
    let b = document.getElementById('currency2').value;
    let m = document.getElementById('money').value;
    if (a === 'VND' && b === 'USD'){
        document.getElementById('ketQua').innerHTML = "Kết quả: " + (m/25922) + " USD";
    }
    else if (a === 'USD' && b === 'VND'){
        document.getElementById('ketQua').innerHTML = "Kết quả: " + (m*25922) + " VND";
    }
    else if (a === 'USD' && b === 'USD'){
        document.getElementById('ketQua').innerHTML = "Kết quả: " + m + " USD";
    }
    else {
        document.getElementById('ketQua').innerHTML = "Kết quả: " + m + " VND";
    }
}