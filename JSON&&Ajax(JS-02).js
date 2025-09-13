var info2 = document.getElementById("info");
var button2 = document.getElementById("zar22");
var counter = 0;
var pageNum = 1;

button2.addEventListener('click',function(){
    var xReq = new XMLHttpRequest();
    xReq.open('GET' , 'JSON_Ajax_JS0'+ pageNum +'.json');
    xReq.onload = function(){
        var xData = JSON.parse(xReq.responseText);
        addHtml(xData);
    };
    pageNum++;
    xReq.send();
});

function addHtml(data){
    if(counter != data.length){
        for(counter; counter < data.length;){
            info2.innerHTML += "Name :" + data[counter].name + "|| Model : " + data[counter].model + " || Year: " + data[counter].year + "  || Type : " ;
            for(var j=0; j<2; j++){
                info2.innerHTML +=  data[counter].type.four[j]+ " / " + data[counter].type.Savik[j]  + " / ";
                if(j == 1){
                    info2.innerHTML += "||<hr> <br>";
                }
            }
            counter++;
            if(counter == data.length){
                counter = 0;
                break;
            }
        }
    }
}

