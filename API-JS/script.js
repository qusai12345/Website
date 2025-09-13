
/*
//الطريقة القديمة
fetch("https://www.breakingbadapi.com/api/").then(function(res){
      return res.json();
}).then(function(data){
    document.write(data);
})

*/

const api ="https://api.breakingbadquotes.xyz/v1/quotes/5";

//الطريقة الجديدة
async function getData(){
    const response = await fetch(api);
    const data = await response.json();

    printData(data);

    // تحويل البيانات إلى نص قابل للعرض
    //document.getElementById("content").innerHTML = "Data : " + (JSON.stringify(data, null, 2));
}

function printData(data){
    const header = document.querySelector("#header");
    const content = document.querySelector("#content");
    header.innerHTML += `
    <select class="form-control" onchange="getQuote(this.value)">
     <option>Select</optino>
     ${data.map(m => `<option> ${m.author} </option>`)}
    </select>`
    const print = data.map(m => m.author);
    console.log(print);
}

function getQuote(vv){
    document.getElementById("output").innerHTML = vv;
}


getData();


