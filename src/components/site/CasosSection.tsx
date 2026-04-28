export function CasosSection() {
  return (
    <section id="casos" className="section casos">
      <div className="container-x">
        <div className="section-header reveal">
          <span className="chapter">Casos reales</span>
          <h2 className="h2">
            Lo que de verdad <em>cuenta</em> sucede después.
          </h2>
        </div>

        <div className="video-wrapper reveal">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/imgs_videos/lateral.jpg"
            aria-label="Coker recuperando movilidad en el monte"
          >
            <source src="/imgs_videos/coker-en-monte.mp4" type="video/mp4" />
            Tu navegador no soporta el reproductor de vídeo.
          </video>
        </div>

        <blockquote className="casos-quote reveal">
          Ver a un compañero volver a correr en el monte después de meses
          postrado es el marketing más potente que tenemos.
          <cite>— Juan Antonio · taller La Gallega, Tenerife</cite>
        </blockquote>
      </div>
    </section>
  );
}
