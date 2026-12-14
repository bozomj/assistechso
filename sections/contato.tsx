import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import Link from 'next/link';

export default function Contato() {
  return (
    <section id='contato' className='contact-section'>
      <div className='contact-copy'>
        <span className='eyebrow'>VAMOS CONVERSAR</span>
        <h2>
          Fale com <span>a gente.</span>
        </h2>
        <p>Entre em contato pelos nossos canais. Estamos prontos para ajudar.</p>
      </div>
      <div className='contact-links'>
        <Link
          href='https://instagram.com/assistechso'
          target='_blank'
          rel='noreferrer'
          className='contact-link'
          aria-label='Instagram da Assistech.so'
        >
          <FontAwesomeIcon icon={faInstagram} />
          <span>Instagram</span>
          <span aria-hidden='true'>↗</span>
        </Link>
        <Link
          href='https://wa.me/5534997668902?text=[Assistechso]'
          target='_blank'
          rel='noreferrer'
          className='contact-link'
        >
          <FontAwesomeIcon icon={faWhatsapp} />
          <span>(34) 99766-8902</span>
          <span aria-hidden='true'>↗</span>
        </Link>
      </div>
    </section>
  );
}
