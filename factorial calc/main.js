function calculateFact(){
    let num=document.getElementById('number').value;
    let factorial=1;
    for(let i=1;i<=num;i++){
        factorial*=i;
    }
    document.getElementById('result').innerHTML="Factorial"+factorial;
}