function backgroundImage() {
    const width = window.innerWidth;
    const height = window.innerHeight; // التصحيح هنا

    const hero = document.getElementById('hero');

    if (hero) { // التأكد من وجود العنصر قبل التعديل عليه
        hero.style.backgroundImage = "url('/images/back-JO.jpg')";
        hero.style.width = width + "px";
        hero.style.height = (height-120) + "px";
        hero.style.backgroundSize = "cover"; // لجعل الصورة تغطي العنصر بالكامل
        hero.style.backgroundPosition = "center"; // توسيط الصورة
        hero.style.display ="flex";
        hero.style.alignItems="center";
        hero.style.justifyContent = "center";
    }
};
// استدعاء الدالة عند تحميل الصفحة
window.addEventListener("load", backgroundImage);



document.addEventListener("DOMContentLoaded", function() {
    const Buttonhide = document.getElementById('hide');
    const closeElements = document.getElementsByClassName('search-form')[0];
    const about = document.getElementsByClassName('about')[0];

    Buttonhide.addEventListener("click", function() {
        if (closeElements.style.display === 'none' || closeElements.style.display === '') {
            closeElements.style.display = 'block';
            about.style.display = 'none';
        } else {
            closeElements.style.display = 'none';
            about.style.display = 'block';
        }
    });

    function saveData(){
        let fullname = document.getElementById('fullname').value;
        let IDJO = document.getElementById('ID-JO').value;
        let numberphone = document.getElementById('numberphone').value;
        let email = document.getElementById('email').value;
        let country = document.getElementById('country').value;
        let city = document.getElementById('city').value;
        let age = document.getElementById('age').value;
    
        let userData = {
            fullname: fullname,
            IDJO: IDJO,
            numberphone: numberphone,
            email: email,
            country: country,
            city: city,
            age: age
        };

        if(userData.fullname != ''){
               //API
              // إرسال البيانات إلى الخادم باستخدام Fetch
            fetch('/save-data', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData)
            })
            .then(response => response.json())
            .then(data => alert('Data saved successfully!'))
            .catch(error => console.error('Error:', error));

            alert('Data saved successfully!');

        } else alert('ERROR : enter the data.');
    
    };
    
    const submit = document.getElementById('submit');
    submit.addEventListener("click", saveData); 
    
});

