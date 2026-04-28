type Faq = { q: string; a: React.ReactNode };

const faqs: Faq[] = [
  {
    q: '¿Hacen envíos a otras islas como Gran Canaria o La Palma?',
    a: (
      <>
        Sí, enviamos soluciones <strong>Su Can</strong> a todo el archipiélago.
        Para ortopedia a medida, recomendamos siempre una cita en nuestro taller
        de Tenerife para un ajuste perfecto — la diferencia entre un dispositivo
        que funciona y uno que se queda en el armario está en ese ajuste
        milimétrico.
      </>
    ),
  },
  {
    q: '¿Cuánto tiempo tarda la fabricación?',
    a: (
      <>
        Al ser fabricantes directos en Tenerife, reducimos los tiempos de espera
        a <strong>7-10 días laborables</strong> desde que validamos el modelo
        con tu veterinario. Sin intermediarios, sin esperas de aduana, sin
        colas.
      </>
    ),
  },
  {
    q: '¿Mi mascota se adaptará fácilmente?',
    a: (
      <>
        El{' '}
        <strong>
          95% de los animales se adaptan en la primera sesión
        </strong>
        . Nosotros te guiamos paso a paso en el proceso de habituación: pautas
        de uso progresivo, ejercicios cortos, refuerzo positivo. Si en las
        primeras semanas algo no encaja, lo ajustamos en el taller sin coste
        extra.
      </>
    ),
  },
  {
    q: '¿Trabajan con veterinarios?',
    a: (
      <>
        Sí. Cada caso parte siempre de un diagnóstico veterinario y la solución
        se valida con la clínica de referencia. Si todavía no tienes veterinario
        especializado en rehabilitación, podemos sugerirte profesionales
        aliados en Canarias.
      </>
    ),
  },
  {
    q: '¿Y si mi perro crece o cambia de peso?',
    a: (
      <>
        Las sillas y prótesis se diseñan con piezas{' '}
        <strong>reemplazables y ajustables</strong>. Cuando crece o cambia de
        peso, no hay que comprar uno nuevo: traemos el dispositivo al taller y
        se actualiza. La primera revisión anual es gratuita.
      </>
    ),
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="section faq">
      <div className="container-x">
        <div className="section-header reveal">
          <span className="chapter">Preguntas frecuentes</span>
          <h2 className="h2">
            Lo que <em>nuestros clientes</em> nos preguntan antes de venir al
            taller.
          </h2>
          <p className="section-lead">
            Si tu duda no aparece aquí, escríbenos por WhatsApp. Respondemos
            siempre antes de que termine el día — y desde el taller, no desde un
            call center.
          </p>
        </div>

        <div className="faq-list reveal">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.q}>
              <summary>
                {faq.q}
                <span className="faq-icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="faq-body">{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
