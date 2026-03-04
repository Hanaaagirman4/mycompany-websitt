// Language Data
const translations = {

    en: {
        heroTitle: "We Build Elegant Modern Websites",
        heroText: "Professional Web Design Solutions for Growing Businesses",
        heroBtn: "Start Your Project",
        servicesTitle: "Our Services",
        contactTitle: "Get Free Consultation",
        name: "Your Name",
        phone: "Your Phone",
        email: "Your Email",
        message: "Your Message",
        submit: "Send Message"
    },

    ar: {
        heroTitle: "نصمم مواقع عصرية وأنيقة",
        heroText: "حلول تصميم احترافية لتطوير أعمالكم",
        heroBtn: "ابدأ مشروعك",
        servicesTitle: "خدماتنا",
        contactTitle: "احصل على استشارة مجانية",
        name: "الاسم",
        phone: "رقم الهاتف",
        email: "البريد الإلكتروني",
        message: "رسالتك",
        submit: "إرسال"
    },

    tr: {
        heroTitle: "Modern ve Şık Web Siteleri Tasarlıyoruz",
        heroText: "İşinizi büyütmek için profesyonel çözümler",
        heroBtn: "Projene Başla",
        servicesTitle: "Hizmetlerimiz",
        contactTitle: "Ücretsiz Danışmanlık Alın",
        name: "Adınız",
        phone: "Telefon Numaranız",
        email: "E-posta",
        message: "Mesajınız",
        submit: "Gönder"
    }
};

function setLanguage(lang) {

    document.getElementById("hero-title").innerText = translations[lang].heroTitle;
    document.getElementById("hero-text").innerText = translations[lang].heroText;
    document.getElementById("hero-btn").innerText = translations[lang].heroBtn;
    document.getElementById("services-title").innerText = translations[lang].servicesTitle;
    document.getElementById("contact-title").innerText = translations[lang].contactTitle;

    document.getElementById("name").placeholder = translations[lang].name;
    document.getElementById("phone").placeholder = translations[lang].phone;
    document.getElementById("email").placeholder = translations[lang].email;
    document.getElementById("message").placeholder = translations[lang].message;
    document.getElementById("submit-btn").innerText = translations[lang].submit;

    if(lang === "ar"){
        document.body.style.direction = "rtl";
    } else {
        document.body.style.direction = "ltr";
    }

    localStorage.setItem("language", lang);
}

// Load saved language
window.onload = function(){
    const savedLang = localStorage.getItem("language") || "en";
    setLanguage(savedLang);
};


// EmailJS
(function(){
    emailjs.init("YOUR_PUBLIC_KEY");
})();

document.getElementById("contact-form")
.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm("YOUR_SERVICE_ID",
                     "YOUR_TEMPLATE_ID",
                     this)
    .then(function() {
        alert("Message sent successfully!");
    }, function(error) {
        alert("Failed to send message.");
    });
});