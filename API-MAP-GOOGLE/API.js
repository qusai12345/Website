// GOOGLE MAPS
let map, bounds;
const API = '52b91eedf1mshb4b3ebf88eca02ap1cb8e4jsnd8e5033d5309'; // استبدله بمفتاحك الصحيح
const init_center = { lat: 51.1666, lng: 10.45 };

function initMap() {
    map = new google.maps.Map(document.getElementById("mapContainer"), {
        center: init_center,
        zoom: 7,
        disableDefaultUI: true,
    });
    bounds = new google.maps.LatLngBounds();
}
window.initMap = initMap;

let markers = [];

// جلب إحداثيات المدينة المحددة
async function getCityCoordinates(city) {
    const url = `https://booking-com15.p.rapidapi.com/api/v1/meta/locationToLatLong?query=${city}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': API,
            'x-rapidapi-host': 'booking-com15.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();

        if (result.latitude && result.longitude) {
            return { lat: parseFloat(result.latitude), lng: parseFloat(result.longitude) };
        } else {
            console.error("No coordinates found for", city);
            return null;
        }
    } catch (error) {
        console.error("Error fetching city coordinates:", error);
        return null;
    }
}

// جلب الفنادق في المدينة المحددة
async function getHotels(city) {
    const coordinates = await getCityCoordinates(city);
    if (!coordinates) return;

    const url = `https://booking-com15.p.rapidapi.com/api/v1/hotels/searchHotels?location=${city}&checkin=2024-07-01&checkout=2024-07-05&page=1&languagecode=en-us`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': API,
            'x-rapidapi-host': 'booking-com15.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();

        if (!result.data || result.data.length === 0) {
            console.error("No hotels found for", city);
            return;
        }

        markers = [];  // إعادة تعيين العلامات القديمة

        result.data.forEach(hotel => {
            // تحقق من وجود إحداثيات الفندق
            if (hotel.latitude && hotel.longitude) {
                const position = { lat: parseFloat(hotel.latitude), lng: parseFloat(hotel.longitude) };
                markers.push(position);
                bounds.extend(new google.maps.LatLng(position));

                // إضافة علامة على الخريطة
                const marker = new google.maps.Marker({
                    position,
                    map,
                    title: hotel.name
                });

                // إضافة معلومات تقييم الفندق (إذا كانت موجودة)
                const infowindow = new google.maps.InfoWindow({
                    content: `
                        <div>
                            <strong>${hotel.name}</strong><br>
                            <p>Rating: ${hotel.rating || 'No rating'}</p>
                            <p>${hotel.formatted_address}</p>
                        </div>
                    `
                });

                marker.addListener("click", () => {
                    infowindow.open(map, marker);
                });
            }
        });

        map.fitBounds(bounds);
    } catch (error) {
        console.error("Error fetching hotels:", error);
    }
}

// تحميل قائمة الدول في قائمة الاختيار
(async function load_language() {
    const languages_list = document.getElementById("languages_list");
    const languages_input = document.getElementById("languages_input");

    const result = await fetchCountries();

    result.data.forEach(e => {
        languages_list.innerHTML += `
            <li data-value="${e.name}" data-sprache="${e.code}">
                <span>${e.name}</span>
            </li>`;
    });

    languages_list.style.display = "none";
    languages_input.addEventListener('click', () => {
        languages_list.style.display = "block";
    });

    document.querySelectorAll("#languages_list li").forEach(option => {
        option.addEventListener('click', () => {
            languages_input.value = option.dataset.value;
            languages_list.style.display = "none";
            getHotels(option.dataset.value);
        });
    });
})();

// البحث التلقائي عن المدن
const search_input = document.getElementById('search');
const auto_suggest_list = document.getElementById("auto_suggest_list");

search_input.addEventListener('input', async function (e) {
    auto_suggest_list.innerHTML = '';
    const result = await fetchCountries();

    result.data.forEach(country => {
        if (e.target.value && country.name.toLowerCase().startsWith(e.target.value.toLowerCase())) {
            auto_suggest_list.innerHTML += `
                <li data-country="${country.name}">
                    <span>${country.name}</span>
                </li>`;
        }
    });

    document.querySelectorAll('#auto_suggest_list li').forEach(selected => {
        selected.addEventListener('click', function () {
            getHotels(this.dataset.country);
            search_input.value = this.dataset.country;
            auto_suggest_list.style.display = "none";
        });
    });

    auto_suggest_list.style.display = "block";
});

// عند الضغط على زر البحث، تحديد الفنادق على الخريطة
const input_search_form = document.querySelector("#submit");

input_search_form.addEventListener("submit", function (e) {
    e.preventDefault();

    markers.forEach(marker => {
        new google.maps.Marker({ position: marker, map });
    });

    map.fitBounds(bounds);
    markers = [];
});
