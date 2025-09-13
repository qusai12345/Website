document.addEventListener("DOMContentLoaded", function () {

    const Enterpage = document.getElementById('EnterPage');

    Enterpage.addEventListener('click', function () {

        let IDuser = document.getElementById('IDuser').value.trim();

        var xReq = new XMLHttpRequest();
        xReq.open('GET', 'user.json', true);
        xReq.onload = function () {
            if (xReq.status >= 200 && xReq.status < 300) {
                try {
                    var xData = JSON.parse(xReq.responseText);
                    addHtml(xData, IDuser);
                } catch (e) {
                    console.error("Invalid JSON format", e);
                }
            } else {
                console.error("Error fetching user.json, Status:", xReq.status);
            }
        };
        xReq.onerror = function () {
            alert("Error loading user data.");
        };
        xReq.send();
    });


    function addHtml(data, IDuser) {
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                if (data[i].IDJO.trim() === IDuser) {
                    document.writeln('<p style="text-align: center; font-size: 45px; font-weight: bold;">About User information :</p>');
                    document.writeln('<p style="text-align: center; font-size: 35px;">Name : ' + data[i].fullname + '</p>');
                    document.writeln('<p style="text-align: center; font-size: 35px;">ID-JO : ' + data[i].IDJO + ' , Age : ' + data[i].age + '</p>');
                    document.writeln('<p style="text-align: center; font-size: 35px;">Number Phone : ' + data[i].numberphone + '</p>');
                    document.writeln('<p style="text-align: center; font-size: 35px;">Email : ' + data[i].email + '</p>');
                    document.writeln('<p style="text-align: center; font-size: 35px;">Country : ' + data[i].country + ' , City : ' + data[i].city + '</p>');                    
                    return;
                }
                else if(data.length == i+1) alert("User not found.");
            }
        } else {
            alert('No users found.');
        }
    }
});

