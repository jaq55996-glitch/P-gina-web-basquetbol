function mostrarHistoria() {
    document.getElementById("texto").innerText =
        "El baloncesto fue inventado en 1891 por James Naismith en Springfield, Massachusetts. " +
        "Su objetivo era mantener activos a los estudiantes durante el invierno. " +
        "Con el tiempo evolucionó, se profesionalizó y dio origen a ligas como la NBA, fundada en 1946. " +
        "Hoy es un deporte global practicado en escuelas, ligas profesionales y Juegos Olímpicos.";

    document.getElementById("imagenes").innerHTML = `
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHL_gidhOtbZf5rRriWtbYUe4fdK-bh5VhGdmAUJB6JLhokJhZyMhi3ZSi7OIV4Dsa9IGGugccxDCq8ciRJkhnpNUpxgQIldnLIQnv0Q&s=10">
        <img src="https://www.lavanguardia.com/files/og_thumbnail/uploads/2019/08/28/5f15f2832d36d.jpeg">
    `;
}

function mostrarReglas() {
    document.getElementById("texto").innerText =
        "El baloncesto se juega entre dos equipos de cinco jugadores. " +
        "El objetivo es anotar puntos introduciendo el balón en el aro del equipo contrario. " +
        "El partido se divide en cuatro cuartos de 10 o 12 minutos según la liga. " +
        "Existen reglas como el drible obligatorio para avanzar, la línea de tres puntos, " +
        "faltas personales, violaciones como pasos, dobles y 24 segundos para lanzar.";

    document.getElementById("imagenes").innerHTML = `
        <img src="https://i.ytimg.com/vi/sSQzfmjQ2J8/maxresdefault.jpg">
        <img src="https://s1.significados.com/foto/cancha-basquetbol-medidas-cke.jpg?class=article">
    `;
}

function irInstagram() {
    window.open("https://www.instagram.com/nba/", "_blank");
}

function mostrarVariante(tipo) {
    let texto = "";
    let imagenes = "";

    if (tipo === "3x3") {
        texto =
            "El baloncesto 3x3 se juega con tres jugadores por equipo en media cancha. " +
            "Los partidos son rápidos y dinámicos, con un reloj de posesión de 12 segundos. " +
            "Aunque mantiene reglas similares al baloncesto profesional, se enfoca más en la velocidad, " +
            "la resistencia y la toma inmediata de decisiones.";

        imagenes = `
            <img src="https://ca-times.brightspotcdn.com/dims4/default/cd319e1/2147483647/strip/false/crop/4902x3268+0+0/resize/1486x991!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F9c%2Fec%2F6dfef45841773bc249be40843602%2Fd87c24cd7b5d453cb6b526fb462b9f83" alt="Baloncesto 3x3">
            <img src="https://image.made-in-china.com/202f0j00sNIiJbBMGckL/3X3-Basketball-Court-Waterproof-PP-Interlocking-Outdoor-Sports-Flooring.webp" alt="Cancha 3x3">
        `;
    }

    if (tipo === "silla") {
        texto =
            "El baloncesto en silla de ruedas está diseñado para atletas con discapacidad física. " +
            "Se juega en una cancha estándar y sigue reglas muy similares al baloncesto profesional. " +
            "Los jugadores utilizan sillas deportivas especializadas y se clasifican según su capacidad funcional.";

        imagenes = `
            <img src="https://media.telemundochicago.com/2024/08/GettyImages-2168221911.jpg?quality=85&strip=all&fit=1024%2C638" alt="Baloncesto en silla de ruedas">
            <img src="https://www.paralympic.org/sites/default/files/2020-05/rebecca-murray-rio-2016-getty.jpg" alt="Paralímpicos">
        `;
    }

    if (tipo === "streetball") {
        texto =
            "El streetball o básquet callejero se juega en canchas urbanas con reglas flexibles. " +
            "Se caracteriza por la creatividad, los trucos individuales y el juego uno contra uno. " +
            "A diferencia del baloncesto profesional, prioriza el espectáculo y la expresión personal.";

        imagenes = `
            <img src="https://media.sivasdescalzo.com/media/wysiwyg/Blog/09-2019/adidas_streetball_svd_7.jpg" alt="Streetball">
            <img src="https://img.redbull.com/images/q_auto,f_auto/redbullcom/2023/6/15/vdcho23vf7qmtyvbxthm/red-bull-king-of-rock-2013-finales" alt="Cancha callejera">
        `;
    }

    document.getElementById("varianteTexto").innerText = texto;
    document.getElementById("varianteImagenes").innerHTML = imagenes;
}
