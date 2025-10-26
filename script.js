/* =========================================================
 SEUS DADOS DE VÍDEO
 Divididos em Filmes e Séries
========================================================= */

const filmes = [
  {
    title: "Apenas Amigos",
    capaUrl: "https://imusic.b-cdn.net/images/item/original/041/5060265151041.jpg?just-friends-2019-just-friends-dvd&class=scaled&v=1558628738",
    videoUrl: "https://drive.google.com/file/d/1EmbFq7PhlBBViSA9W0vxB55BAh_J7pBF/view?usp=drivesdk"
  },
  {
    title: "Call me By Your Name",
    capaUrl: "https://assets.b9.com.br/wp-content/uploads/2018/01/callmeposter.jpg",
    videoUrl: "https://drive.google.com/file/d/1N3cT_MXvMZ5PPrv8kRRvbSX8fmv6iZJS/view?usp=drivesdk"
  },
  {
    title: "Caramelo",
    capaUrl: "https://saocarlosnotoque.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/10/caramelo.png.webp",
    videoUrl: "https://drive.google.com/file/d/1RY-uDb1VU9cXjFNSlC5f1DpS2gVoIT-N/view?usp=drivesdk"
  },
  {
    title: "Chico Bento e a Goiabeira",
    capaUrl: "https://bubblegeek.com.br/media/filme-chico-bento-e-a-goiabeira-maraviosa-filme-live-action-mauricio-de-sousa.webp",
    videoUrl: "https://drive.google.com/file/d/136vVJTtu1xr5BCOKND3E6TNrsu6tIWfK/view?usp=drivesdk"
  },
  {
    title: "Faça ela Voltar",
    capaUrl: "https://s2-g1.glbimg.com/iqte5uNZjbc6EQqsYsDqFWi95ss=/0x108:864x1153/1000x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2025/B/W/nZXeUiR8qoFpJinZn52A/whatsapp-image-2025-08-20-at-11.31.23.jpeg",
    videoUrl: "https://drive.google.com/file/d/1nc1KxYk_zz_3jTM5gUUv9XcPmYG4eC-_/view?usp=drivesdk"
  },
  {
    title: "Inerestelar",
    capaUrl:"https://www.cineplayers.com/sites/default/files/styles/poster/public/posters/2020/11/stellar.jpg?itok=jNR9iYlK",
    videoUrl: "https://drive.google.com/file/d/1f0i5uo2S1-OA7imIyCOREhQj1fsYfXF1/view?usp=drivesdk"
  },
  {
    title: "Lilo and Stitch",
    capaUrl: "https://limeiramilgrau.com.br/wp-content/uploads/2025/06/Lilo-Stitch-2.jpeg",
    videoUrl: "https://drive.google.com/file/d/14YWlpn--lORwr5CRrOjOUcVEY5-HgXli/view?usp=drivesdk"
  },
  {
    title: "Minha Culpa",
    capaUrl: "https://pipocasclub.com.br/wp-content/uploads/2023/05/CULP_2023_KeyArt_PRE_27x40_PV_br-PT-1-e1683739874151.jpg",
    videoUrl: "https://drive.google.com/file/d/105_wnxJGE9NgcCSWUjAvwizPRKQ8SgYz/view?usp=drivesdk"
  },
  {
    title: "Sua Culpa",
    capaUrl: "https://cinepop.com.br/wp-content/uploads/2024/08/20240809_092644.jpg.avif",
    videoUrl: "https://drive.google.com/file/d/1n1YEQ5H15d-Lb95vzCYO9oV1vTwDm1TZ/view?usp=drivesdk"
  },
  {
    title: "Nossa Culpa",
    capaUrl: "https://www.presenca.pt/cdn/shop/files/60740066_Culpa_Nossa_RL_1024x1024.jpg?v=1758099084",
    videoUrl: "https://drive.google.com/file/d/1tdk5Oacy3AWzl3ajY9xajZ9K69OU5ri3/view?usp=drivesdk"
  },
  {
    title: "O Auto da Compadecida",
    capaUrl: "https://images.justwatch.com/poster/302483003/s166/o-auto-da-compadecida.avif",
    videoUrl: "https://drive.google.com/file/d/1QxX5xwmJbkqH7x-91_t3JA6XrIu2TtLX/view?usp=drivesdk"
  },
  {
    title: "Premonição 6",
    capaUrl: "https://br.web.img3.acsta.net/r_1024_576/img/f7/65/f76503636a4a78e0b072425973eb06f9.jpg",
    videoUrl: "https://drive.google.com/file/d/1kBCmbdJHHaY-0fKRflp-ZOaqdWEOhUS4/view?usp=drivesdk"
  },
  {
    title: "Vermelho Branco e Sangue Azul",
    capaUrl: "https://img.nsctotal.com.br/wp-content/uploads/2023/08/Vermelho-Branco-e-Sangue-Azul-elenco-sinopes-e-tudo-sobre-o-filme.jpg",
    videoUrl: "https://drive.google.com/file/d/1OXn2kohF7X881D2lWaHgGHtIv7hbf6s8/view?usp=drivesdk"
  },
  {
    title: "Vidro",
    capaUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgWdkMvy8qlgO9Ak_Vla-vG-8sHKvlRafBxUsS-p9BvJkmRB5v2vV3gzY91wW6k8dQkGNSnFr7u59dzuyBRXbW7VVq1aFjDo3_cDn7uwjCPNEiF-ISLtsMd6KvTRKQWFA_hKPP175GwNDU/s1600/vidro.png",
    videoUrl: "https://drive.google.com/file/d/1ZscFB9H6Wxs1XvgR-4760pe6CCUj6bQK/view?usp=drivesdk"
  },
 ];
    
    
  
    
const series = [
  {
    title: "Série Policial Misteriosa - Temp 1",
    capaUrl: "URL_DA_SUA_IMAGEM_DE_CAPA_AQUI_SERIE1.jpg",
    videoUrl: "URL_DE_COMPARTILHAMENTO_DO_GOOGLE_DRIVE_AQUI_SERIE1"
  },
  {
    title: "Desenho Animado para Crianças",
    capaUrl: "URL_DA_SUA_IMAGEM_DE_CAPA_AQUI_SERIE2.jpg",
    videoUrl: "URL_DE_COMPARTILHAMENTO_DO_GOOGLE_DRIVE_AQUI_SERIE2"
  },
   
];


/* =========================================================
 FUNÇÃO PARA RENDERIZAR OS CARDS (Não precisa mexer aqui)
========================================================= */
function renderizarVideos(galeriaId, listaDeVideos) {
  const gallery = document.getElementById(galeriaId);
  if (!gallery) {
    console.error(`Galeria com ID "${galeriaId}" não encontrada.`);
    return;
  }
  gallery.innerHTML = ""; // Limpa a galeria antes de renderizar

  listaDeVideos.forEach(video => {
    const card = document.createElement("div");
    card.className = "video-card";

    card.innerHTML = `
      <img src="${video.capaUrl}" alt="${video.title}">
      <div class="video-card-info">
        <h3>${video.title}</h3>
      </div>
    `;

    card.addEventListener("click", function() {
      window.open(video.videoUrl, "_blank");
    });

    gallery.appendChild(card);
  });
}

/* =========================================================
 RENDERIZA AS GALERIAS QUANDO A PÁGINA CARREGA
========================================================= */
document.addEventListener("DOMContentLoaded", function() {
  renderizarVideos("filmes-gallery", filmes);
  renderizarVideos("series-gallery", series);

  // Exemplo de como mudar o título dinamicamente (opcional)
  // document.getElementById("site-title").textContent = "Meus Filmes e Séries!";
});