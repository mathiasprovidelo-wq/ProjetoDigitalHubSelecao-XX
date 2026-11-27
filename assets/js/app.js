const formBusca = document.getElementById('formBusca');
formBusca.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const palavra = document.getElementById('campoBusca').value.toLowerCase();
    if (palavra.includes('ingresso')){
        location.hash = 'ingressos';
    } else if (palavra.includes('noticia')){
        location.hash = 'noticias';
    } else if (palavra.includes('calendario')){
        location.hash = 'calendario';
    } else if (palavra.includes('formulario')){
        location.hash = 'formulario';
    } else if (palavra.includes('inicio')){
        location.hash = 'inicio';
    } else {
        alert('Seção não encontrada!');
    }
});

