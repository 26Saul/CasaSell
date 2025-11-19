const btnVerPropiedades = document.querySelector('.cta-button');
btnVerPropiedades.addEventListener('click', () => {

  const sectionHouse = document.getElementById('house');
  sectionHouse.scrollIntoView({ behavior: 'smooth' });
});

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-contacts");
    const btnail = document.getElementById("btn-mail");
    const errors = document.getElementById("errors");

    btnmail.addEventListener("click", function (event) {
        event.preventDefault(); 

        errors.textCwontent = ""; 

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        let listaerrors = [];

        if (name.length < 3) {
            lista.push("El nombre debe tener al menos 3 caracteres.");
        }

        const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!patronEmail.test(email)) {
            listaerrors.push("El email no es válido.");
        }

        const patronTelefono = /^[0-9]{7,14}$/;
        if (!patronTelefono.test(phone)) {
            listaerrors.push("El teléfono debe tener entre 7 y 14 números.");
        }

        if (message.length < 10) {
            listaerrors.push("El mensaje debe tener al menos 10 caracteres.");
        }

        if (listaerrors.length > 0) {
            errors.textContent = listaerrors.join(" | ");
            return;
        }

        alert("Solicitud recibida, gracias por contactarnos!.");
    });

});

(function () {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-content img');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  const thumbnails = Array.from(document.querySelectorAll('.house-card img'));
  let currentIndex = 0;

  function openAt(index) {
    const img = thumbnails[index];
    if (!img) return;
    currentIndex = index;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
    openAt(currentIndex);
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % thumbnails.length;
    openAt(currentIndex);
  }

  document.querySelectorAll('.img-btn').forEach((btn, i) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openAt(i);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);

  document.addEventListener('keydown', (e) => {
    if (lightbox.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    }
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
})();

/* CRU */
document.addEventListener("DOMContentLoaded", function () {

    const formHouse = document.getElementById("form-house");
    const productList = document.getElementById("product-list");

    let productos = JSON.parse(localStorage.getItem("productos")) || [];

    function mostrarProductos() {
        productList.innerHTML = "";

         productos.forEach((producto) => {
            const li = document.createElement("li");
            li.classList.add("crud-item");

            li.innerHTML = `
                <img src="${producto.imagen}" class="crud-img">
                <div>
                    <strong>${producto.nombre}</strong><br>
                    ${producto.precio}€
                </div>
            `;

            productList.appendChild(li);
        });
    }

    mostrarProductos();

    formHouse.addEventListener("submit", function (event) {
        event.preventDefault();

        const nombre = document.getElementById("prod-name").value.trim();
        const precio = document.getElementById("prod-price").value.trim();

        if (nombre === "" || precio === "") {
            alert("Debes rellenar todos los campos.");
            return;
        }

        const nuevoProducto = {
            nombre: nombre,
            precio: precio
        };

        productos.push(nuevoProducto);

        localStorage.setItem("productos", JSON.stringify(productos));

        mostrarProductos();

        formHouse.reset();
    });

});