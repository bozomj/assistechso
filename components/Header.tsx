import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = [
    { link: '#servicos', label: 'Serviços' },
    { link: '#recomendacoes', label: 'Recomendações' },
    { link: '#contato', label: 'Contato' },
  ];

  return (
    <header className='site-header'>
      <nav className='section-container nav-inner' aria-label='Navegação principal'>
        <Link href='/' className='brand-link' aria-label='Assistech.so - início'>
          <Image
            src='/img/logo.png'
            alt='Assistech.so Informática'
            height={112}
            width={500}
            priority
            className='brand-logo'
          />
        </Link>

        <button
          type='button'
          className='menu-toggle'
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls='primary-menu'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <div id='primary-menu' className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          {menu.map((e, key) => (
            <Link
              key={key}
              href={e.link}
              className='nav-link'
              onClick={() => setMenuOpen(false)}
            >
              {e.label}
            </Link>
          ))}
          <a
            className='nav-cta'
            href='https://wa.me/5534997668902?text=[Assistechso]'
            target='_blank'
            rel='noreferrer'
          >
            Fale conosco <span aria-hidden='true'>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
