
async function carregarPost() {
    const container = document.getElementById("post");
    const parametros = new URLSearchParams(window.location.search);
    const slug = parametros.get("slug");

    if (!slug) {
        container.textContent = "Postagem não encontrada.";
        return;
    }

    try {
        const resposta = await fetch(`/api/posts/${encodeURIComponent(slug)}`);

        if (!resposta.ok) {
            throw new Error("Postagem não encontrada.");
        }

        const post = await resposta.json();

       container.innerHTML = `
    <section class="hero-post">

        <nav class="breadcrumb">
            <a href="index.html">Início</a> >
            <a href="blog.html">Blog EcoMovimento</a> >
            <span>${post.categoria || ""}</span>
        </nav>

        <span class="categoria-post">
            ${post.categoria || ""}
        </span>

        <h1>${post.titulo}</h1>

        <p class="resumo-post">
            ${post.resumo || ""}
        </p>

        <div class="meta-post">
            <span>${post.autor || "Equipe EcoMovimento"}</span>
            <span>
                ${post.criado_em
                    ? new Date(post.criado_em).toLocaleDateString("pt-BR")
                    : ""}
            </span>
        </div>

        ${post.imagem_url ? `
            <img class="imagem-principal-post"
                 src="${post.imagem_url}"
                 alt="${post.titulo}">
        ` : ""}

    </section>

    <div class="texto-post">
        ${post.conteudo || ""}
    </div>
`;
    } catch (erro) {
        container.textContent = "Não foi possível carregar a postagem.";
        console.error(erro);
    }
}

carregarPost();
