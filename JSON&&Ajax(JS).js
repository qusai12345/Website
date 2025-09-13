var info = document.getElementById("info");
var button = document.getElementById("zar");
var counter = 0;

button.addEventListener('click',function(){

    var xReq = new XMLHttpRequest();
    xReq.open('GET', 'JSON_Ajax_JS.json', true);
    xReq.onload = function() {
        var xData = JSON.parse(xReq.responseText);
        // هنا نعرض الخصائص بشكل صحيح
        //document.write("<h1>" + xData[0].name + " - " + xData[0].model + "</h1>");
        //info.innerHTML +="Name : " + xData[0].name + "  Model :" + xData[0].model + "<br>";

        addHtml(xData);
    };
    xReq.send();

});

function addHtml(data){
   if(counter != data.length){
    for(counter; counter < data.length;){
        info.innerHTML +="Name : " + data[counter].name + " || Model :" + data[counter].model + "<hr><br>";
        counter++;
        break;
    }
   }
}
