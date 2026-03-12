function leapYearCheck(){
    let year=document.querySelector('input').value;
    if(year%4===0){
        document.getElementById('result').innerText=year+"is a leap year";
    }else{
        document.getElementById('result').innerText=year+"is not a leap year";
    }
}