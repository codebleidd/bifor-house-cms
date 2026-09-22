import { Banner } from '@payloadcms/ui/elements/Banner'
import React from 'react'

import { SeedButton } from './SeedButton'
import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <div className={baseClass}>
      <Banner className={`${baseClass}__banner`} type="success">
        <h4>Witaj w panelu Bifor House!</h4>
      </Banner>
      Zanim zaczniesz edytować treści:
      <ul className={`${baseClass}__instructions`}>
        <li>
          <SeedButton />
          {' i uzupełnij panel przykładowymi stronami (Start, Cennik, O nas, Lista gier) '}
          oraz nawigacją i stopką, a potem{' '}
          <a href="/" target="_blank">
            zobacz stronę
          </a>
          {' na żywo.'}
        </li>
        <li>
          Uzupełnij <strong>Ustawienia lokalu</strong>, <strong>Nawigację</strong> i{' '}
          <strong>Stopkę</strong> w menu globalnym po lewej stronie.
        </li>
        <li>
          Wartości oznaczone gwiazdką (<strong>*</strong>) w treściach przykładowych — ceny, godziny
          otwarcia, adres — są tymczasowe. Zastąp je danymi potwierdzonymi przez klienta przed
          publikacją.
        </li>
        <li>Publikacja strony automatycznie odświeża jej adres na stronie internetowej.</li>
      </ul>
    </div>
  )
}

export default BeforeDashboard
