let inpHeight = document.getElementById("inpHeight");
let inpWeight = document.getElementById("inpWeight");
let calculatedBmi = document.getElementById("outValue");
let btn = document.getElementById("btn");
let span = document.getElementById("weight-condition");

//function for click
btn.addEventListener("click", ()=>{
    let bmi = inpWeight.value / (inpHeight.value/100)**2 ;
    calculatedBmi.value = bmi.toFixed(2);

    //Weight condition
    if( bmi <= 18.5){
        span.textContent = " Under Weight";
    }
    else if( 18.5 < bmi && bmi <= 24.9){
        span.textContent = " Normal Weight";
    }
    else if( 24.9 < bmi && bmi <= 29.9){
        span.textContent = " Over Weight";
    }
    else if( 29.9 < bmi){
        span.textContent = " Obesity ";
    }
})
