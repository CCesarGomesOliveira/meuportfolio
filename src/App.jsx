import './App.css'
function App() {

  return (
    <>
    <section className='tela_1'>
    <div className='textos_superiores'>
    <h1 id='titulo_principal'>
      <span id='span_1'>Portfólio</span> de Cassiano Cesar
    </h1>

    <p id='paragrafo_1'>Cassiano Cesar's portfolio</p>
    <h2 id='subtitulo_1'>Aqui você encontra minhas criações, projetos e até me conhece um pouco mais</h2>
    <p id='paragrafo_2'>Here you can find my creations, projects and get to know me more</p>
    </div>
    <div className='section_embed'>
      <iframe width="304" height="173" src="https://www.youtube.com/embed/Z8w0mGdFnD0?si=R_3wloosUUNFKaz9&amp;controls=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>   
      
      <iframe width="304" height="173" src="https://www.youtube.com/embed/GySih_bhTEA?si=-j-6U_c37GlytQbp&amp;controls=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      
      <iframe width="304" height="173" src="https://www.youtube.com/embed/8RCSNY_s_Xk?si=Vkcr3jobMorl-gVN&amp;controls=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

      </div>
      <div className='shorts'>
         <iframe width="315" height="560" src="https://youtube.com/embed/GWti87RKno8?si=4mlpMzMEIKTYR80w" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </section>
    </>
  )
}

export default App
