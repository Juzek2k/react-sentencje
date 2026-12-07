import { useContext, useState } from 'react';
import { MotywContext } from './MotywContext.js';

function Sentencja({ tekst, autor }) {
  const [ulubiona, setUlubiona] = useState(false);
  const motyw = useContext(MotywContext);

  function przelacz() {
    setUlubiona(!ulubiona);
  }

  return (
    <article className={`sentencja ${motyw}`}>
      <p>{tekst}</p>
      {autor && <p className="autor">- {autor}</p>}
      <button onClick={przelacz}>
        {ulubiona ? 'ulubiona' : 'dodaj do ulubionych'}
      </button>
    </article>
  );
}

export default Sentencja;
```[cite: 19, 20]
* *Weryfikacja:* Po uruchomieniu serwera (np. `npm run dev -- --bypass-lock`) i kliknięciu przycisku `Motyw: jasny` napis zmienia się na `Motyw: ciemny`, a karty przełączają wygląd na ciemny[cite: 20].
