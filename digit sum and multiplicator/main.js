function calculate(){
 let num=document.getElementById('number').value;
 let values=num.toString().split("");
 let sum=0;
 let product=1;
 for(let i=0;i<values.length;i++){
    sum+=Number(values[i]);
    product*=Number(values[i]);
 } 
 document.getElementById('sum').innerText="Sum:"+sum;
 document.getElementById('product').innerText="Product:"+product;
}