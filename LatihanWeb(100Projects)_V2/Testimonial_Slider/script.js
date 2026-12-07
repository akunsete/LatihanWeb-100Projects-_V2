const photoProfile = document.getElementById("PhotoProfile");
const descriptionParagph = document.getElementById("DescriptionParagph");
const username = document.getElementById("Username");

const data_testimonials = [
    {
        photo: "Photos/Silver_Wolf_999_CUTE.png",
        name: "Silver Wolf 999",
        description: "Ahli memodifikasi data dan menciptakan kelemahan musuh. Silver Wolf membuktikan bahwa dengan kemampuan retas yang tepat, pertahanan sekuat apa pun hanyalah barisan kode yang mudah dihancurkan."
    },
    {
        photo: "Photos/YaoGuang_Kecil_Cute.png",
        name: "Yao Guang",
        description: "Ahli memprediksi takdir dan menyingkap misteri masa depan. Yaoguang membuktikan bahwa dengan wawasan spiritual yang tepat, rahasia segelap apa pun hanyalah lembaran buku yang mudah dibaca."
    },    
    {
        photo: "Photos/Sparxie_Kecil_Lucu.png",
        name: "Sparxie",
        description: "Ahli memanipulasi energi dan membalikkan arah pertempuran. Sparxie membuktikan bahwa dengan kalkulasi taktik yang tepat, kekacauan separah apa pun hanyalah variabel acak yang mudah dikendalikan."
    }
];


let indexData = 0;

updateSlide()

function updateSlide() {
    const {name,description,photo} = data_testimonials[indexData];
    photoProfile.src = photo;
    descriptionParagph.innerText = description;
    username.innerText = name;
    indexData ++;

    if(indexData === data_testimonials.length) {
        indexData = 0;
    };

    setTimeout(() => {
        updateSlide();
    },10000);
};