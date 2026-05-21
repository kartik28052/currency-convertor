let amountentered=document.querySelector("#amount");
let fromcurrency=document.querySelector("#from");
let tocurrency=document.querySelector("#to");
let result=document.querySelector("#result");
let button=document.querySelector("#submit");

button.addEventListener("click",convert)

async function convert(){

    let amount=amountentered.value;
    let from=fromcurrency.value;
    let to=tocurrency.value;

    if(!amount){
        alert("please enter the amount");
        return;
    }

    let url=`https://api.frankfurter.dev/v2/rate/${from}/${to}`;
    let conversion=await fetch(url);

    let data=await conversion.json();

    let convertedoutput=(data.rate * amount).toFixed(2);;

    result.value=convertedoutput;

}



