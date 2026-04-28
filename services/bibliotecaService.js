// const filmeService = {
//     listar: () => {
//         return filmeRepository.listar();
//     },

//     adicionar: (filme) => {
//         if (!filme.nome) {
//             alert("Nome é obrigatório!");
//             return;
//         }
// return filmeRepository.salvar(filme);
//     }
// }
const bibliotecaService = {
    listar: () => {
        return bibliotecaRepository.listar();
    },

    adicionar: (livro) => {
        if (!livro.titulo) {
            alert("Título é obrigatório!");
            return;
        }
        return bibliotecaRepository.salvar(livro);
    },

    remover: (titulo) => {
        bibliotecaRepository.remover(titulo);
        return;
    }
};