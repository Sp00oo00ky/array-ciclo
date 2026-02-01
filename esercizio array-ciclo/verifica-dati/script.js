const nomeInput = document.getElementById('nome');
const cognomeInput = document.getElementById('cognome');
const calcButton = document.getElementById('calc-btn');
const resetButton = document.getElementById('reset-btn');
const risultato = document.getElementById('risultato');
const personeCheHannoAccesso = [];

personeCheHannoAccesso.push(
    { nome: 'Mario', cognome: 'Rossi' },
    { nome: 'Luigi', cognome: 'Verdi' },
    { nome: 'Anna', cognome: 'Bianchi' }
);

resetButton.addEventListener('click', function () {
    nome.value = '';
    cognome.value = '';
    risultato.innerText = '';
});



calcButton.addEventListener('click', function (event)
{
    event.preventDefault();

    const nome = nomeInput.value.trim();
    const cognome = cognomeInput.value.trim();

    if (nome === '' || cognome === '') {
        risultato.innerText = 'Per favore, compila entrambi i campi.';
        return;
    }

    const persona = { nome: nome, cognome: cognome };

    const hannoAccesso = personeCheHannoAccesso.some(
        p => p.nome === persona.nome && p.cognome === persona.cognome
    );

    if (hannoAccesso) {
        risultato.innerText = `Accesso consentito, benvenuto/a ${persona.nome} ${persona.cognome}`;
    } else {
        risultato.innerText = `Accesso negato. ${persona.nome} ${persona.cognome} non è autorizzato/a.`;
    }
});