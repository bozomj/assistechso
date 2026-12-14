import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLaptop,
  faMicrochip,
  faNetworkWired,
  faScrewdriverWrench,
} from '@fortawesome/free-solid-svg-icons';
import Header from '@/components/Header';
import Contato from '../sections/contato';
import Produtos from './produtos/produtos';

const services = [
  {
    icon: faMicrochip,
    title: 'Reparos',
    description:
      'Computadores, notebooks, placas-mãe e placas de vídeo.',
  },
  {
    icon: faLaptop,
    title: 'Hardware e sistemas',
    description:
      'Reparo em placa lógica e carcaça, atualização de BIOS, manutenção preventiva, troca de tela, instalação de sistemas e backup. Atualização e troca de SSD, HD, memória, processador e periféricos.',
  },
  {
    icon: faScrewdriverWrench,
    title: 'Manutenção',
    description:
      'Computador lento ou travando, tela azul ou preta, sistema que não carrega, computador que não liga, reinicializações e remoção de vírus.',
  },
  {
    icon: faNetworkWired,
    title: 'Redes e internet',
    description:
      'Suporte em redes e internet, cabeamento e configuração de roteadores e repetidores.',
  },
];

const quoteUrl =
  'https://wa.me/5534997668902?text=[Assistechso]%20Ol%C3%A1!%20gostaria%20de%20solicitar%20um%20or%C3%A7amento';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id='top' className='hero'>
          <div className='hero-inner'>
            <div className='hero-copy'>
              <span className='eyebrow'>
                <span className='status-dot' />
                ASSISTÊNCIA TÉCNICA EM INFORMÁTICA
              </span>
              <h1>
                Tecnologia funcionando.
                <span> Você tranquilo.</span>
              </h1>
              <p className='hero-description'>
                Serviços de manutenção em computadores, notebooks e placas-mãe,
                com suporte técnico em TI para você e sua empresa.
              </p>
              <div className='hero-actions'>
                <a className='button button-primary' href={quoteUrl} target='_blank' rel='noreferrer'>
                  Solicite um orçamento
                  <span aria-hidden='true'>↗</span>
                </a>
                <a className='button button-secondary' href='#servicos'>
                  Conheça os serviços
                </a>
              </div>
              <div className='hero-note'>
                <span className='hero-note-mark' aria-hidden='true'>✓</span>
                Cuidado técnico para os equipamentos que fazem parte do seu dia.
              </div>
            </div>

            <div className='hero-visual' aria-label='Ilustração de suporte técnico'>
              <div className='visual-orbit orbit-outer' />
              <div className='visual-orbit orbit-inner' />
              <div className='visual-glow' />
              <div className='device-card'>
                <div className='device-topbar'>
                  <span />
                  <span />
                  <span />
                  <span className='device-label'>ASSISTECH.SO</span>
                </div>
                <div className='device-screen'>
                  <div className='screen-icon'>
                    <FontAwesomeIcon icon={faLaptop} />
                  </div>
                  <div className='screen-line screen-line-long' />
                  <div className='screen-line screen-line-short' />
                  <div className='screen-status'>
                    <span className='status-dot' />
                    SUPORTE ESPECIALIZADO
                  </div>
                </div>
                <div className='device-base' />
              </div>
              <div className='floating-chip chip-one'>
                <FontAwesomeIcon icon={faMicrochip} />
                <span>Hardware</span>
              </div>
              <div className='floating-chip chip-two'>
                <FontAwesomeIcon icon={faNetworkWired} />
                <span>Conectividade</span>
              </div>
              <div className='visual-caption'>
                <span className='caption-mark'>A.</span>
                <span>Assistência feita com atenção aos detalhes.</span>
              </div>
            </div>
          </div>
          <div className='hero-bottom-line' />
        </section>

        <section id='servicos' className='services-section'>
          <div className='section-container'>
            <div className='section-heading'>
              <span className='eyebrow eyebrow-dark'>COMO PODEMOS AJUDAR</span>
              <h2>
                Seu problema tem
                <span> solução.</span>
              </h2>
              <p>
                Do diagnóstico à manutenção, conte com suporte para cuidar da
                sua tecnologia.
              </p>
            </div>

            <div className='services-grid'>
              {services.map((service, index) => (
                <article className='service-card' key={service.title}>
                  <div className='service-card-top'>
                    <span className='service-icon'>
                      <FontAwesomeIcon icon={service.icon} />
                    </span>
                    <span className='service-number'>
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>

            <div className='services-cta'>
              <p>Precisa de ajuda com seu equipamento?</p>
              <a className='text-link' href={quoteUrl} target='_blank' rel='noreferrer'>
                Converse com a gente <span aria-hidden='true'>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section id='recomendacoes' className='recommendations-section'>
          <div className='section-container'>
            <div className='recommendations-heading'>
              <div>
                <span className='eyebrow'>SELEÇÃO ASSISTECH</span>
                <h2>Recomendações</h2>
              </div>
              <p>
                Acessórios para acompanhar sua rotina, selecionados para você.
              </p>
            </div>
            <Produtos />
            <div id='produtos' className='coming-soon'>
              <span className='coming-soon-icon' aria-hidden='true'>✳</span>
              <div>
                <h3>Novidades a caminho</h3>
                <p>Estamos preparando mais recomendações para você.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className='site-footer'>
          <div className='section-container'>
            <Contato />
            <div className='footer-bottom'>
              <a href='#top' className='footer-brand' aria-label='Voltar ao início'>
                ASSISTECH<span>.SO</span>
              </a>
              <p>Assistência técnica com atenção em cada detalhe.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
