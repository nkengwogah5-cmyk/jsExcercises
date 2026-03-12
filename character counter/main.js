// let textarea= document.getElementById("text");
// textarea.addEventListener("input",function(){
//     let characters=textarea.value.length;
//     document.getElementById("count").innerText=characters;
// });
function charCount(){
    let text=document.getElementById('text').value;
    let countTot=text.length;
    document.getElementById('count').innerText=countTot;
    countTot[0].innerText=`Count:${count}`;
}