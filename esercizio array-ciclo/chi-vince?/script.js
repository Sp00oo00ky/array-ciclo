/*
genera un numero random da 1 a 6, sia per il giocatore sia per il computer,
stabilisci il vincitore, in base a chi fa il numero piu alto.
*/

const button = document.getElementById('genera-btn');
const risultato = document.getElementById('risultato');

button.addEventListener('click',
    function generaNumero() {
        const numeroGiocatore = Math.floor(Math.random() * 10) + 1;
        const numeroComputer = Math.floor(Math.random() * 10) + 1;

        if (numeroGiocatore > numeroComputer) {
            risultato.innerText = `Hai vinto! Il tuo numero è ${numeroGiocatore}, il numero del computer è ${numeroComputer}.`;
        } else if (numeroGiocatore < numeroComputer) {
            risultato.innerText = `Hai perso! Il tuo numero è ${numeroGiocatore}, il numero del computer è ${numeroComputer}.`;
        } else {
            risultato.innerText = `Pareggio! Entrambi avete fatto ${numeroGiocatore}.`;
        }
    }
);  


