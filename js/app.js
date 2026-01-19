document.querySelectorAll('.scroll-link').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    var target = document.querySelector(e.target.getAttribute('href'));
    target.scrollIntoView({block: 'start', inline: 'center', behavior: 'smooth'});
  });
});

window.enviarWhatsApp = function() {
    let mensaje = "Hola, quiero información sobre el SFSTOCK";
    let telefono = "51928813399";
    let url = "https://wa.me/" + telefono + "?text=" + encodeURIComponent(mensaje);
    window.open(url, "_blank");
};
