// ==========================================
// LUCRAREA DE LABORATOR 1 - JAVASCRIPT
// PARADIGMA SCRIPTICA
// SARCINA 1 - EXERCITIILE 1-10
// ==========================================

// Cream continutul pentru prima sarcina
document.getElementById("sarcina1").innerHTML = `

    <!-- Exercitiul 1 -->
    <div class="exercitiu">
        <h3>Exercitiul 1 - Suma a doua numere</h3>
        <button id="btnSuma">Calculeaza suma</button>
        <p id="rezultatSuma"></p>
    </div>

    <!-- Exercitiul 2 -->
    <div class="exercitiu">
        <h3>Exercitiul 2 - Factorialul unui numar</h3>
        <button id="btnFactorial">Calculeaza factorialul</button>
        <p id="rezultatFactorial"></p>
    </div>

    <!-- Exercitiul 3 -->
    <div class="exercitiu">
        <h3>Exercitiul 3 - Numararea vocalelor</h3>
        <button id="btnVocale">Numara vocalele</button>
        <p id="rezultatVocale"></p>
    </div>

    <!-- Exercitiul 4 -->
    <div class="exercitiu">
        <h3>Exercitiul 4 - Schimbarea culorii fundalului</h3>
        <button id="btnCuloare">Schimba culoarea</button>
    </div>

    <!-- Exercitiul 5 -->
    <div class="exercitiu">
        <h3>Exercitiul 5 - Cronometru automat</h3>
        <p>Secunde trecute: <span id="secunde">0</span></p>
    </div>

    <!-- Exercitiul 6 -->
    <div class="exercitiu">
        <h3>Exercitiul 6 - Adaugarea elementelor intr-o lista</h3>
        <button id="btnLista">Adauga element</button>
        <ul id="listaElemente"></ul>
    </div>

    <!-- Exercitiul 7 -->
    <div class="exercitiu">
        <h3>Exercitiul 7 - Ascunderea si afisarea unui paragraf</h3>
        <p id="paragraf">Acesta este un paragraf care poate fi ascuns sau afisat.</p>
        <button id="btnAscunde">Ascunde / Afiseaza</button>
    </div>

    <!-- Exercitiul 8 -->
    <div class="exercitiu">
        <h3>Exercitiul 8 - Efect la trecerea mouse-ului</h3>
        <p id="textMouse">Treci cu mouse-ul peste acest text!</p>
    </div>

    <!-- Exercitiul 9 -->
    <div class="exercitiu">
        <h3>Exercitiul 9 - Slider de imagini</h3>
        <img id="imagineSlider"
             src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
             alt="Imagine peisaj"
             width="100%">
        <p>Imaginea se schimba automat la fiecare 3 secunde.</p>
    </div>

    <!-- Exercitiul 10 -->
    <div class="exercitiu">
        <h3>Exercitiul 10 - Calculator simplu</h3>

        <input type="number" id="numar1" placeholder="Primul numar">
        <input type="number" id="numar2" placeholder="Al doilea numar">

        <div>
            <button class="operatie" data-op="+">+</button>
            <button class="operatie" data-op="-">-</button>
            <button class="operatie" data-op="*">×</button>
            <button class="operatie" data-op="/">÷</button>
        </div>

        <p id="rezultatCalculator">Rezultatul va aparea aici.</p>
    </div>
`;


// ==========================================
// SARCINA 2 - STRUCTURA EXERCITIILOR 1-10
// ==========================================

document.getElementById("sarcina2").innerHTML = `

    <!-- Exercitiul 1 -->
    <div class="exercitiu">
        <h3>Exercitiul 1 - Ghici numarul</h3>
        <p>Ghicește numărul dintre 1 și 100!</p>
        <input type="number" id="ghicire" placeholder="Introdu numarul">
        <button id="btnGhicire">Verifica</button>
        <p id="rezultatGhicire"></p>
    </div>

    <!-- Exercitiul 2 -->
    <div class="exercitiu">
        <h3>Exercitiul 2 - Contor de click-uri</h3>
        <p>Numar de click-uri: <span id="contor">0</span></p>
        <button id="btnClick">Apasa aici!</button>
        <button id="btnResetClick">Reseteaza</button>
    </div>

    <!-- Exercitiile 3 si 4 -->
    <div class="exercitiu">
        <h3>Exercitiile 3 si 4 - Sistem de notite</h3>
        <input type="text" id="textNotita" placeholder="Scrie o notita">
        <button id="btnNotita">Adauga</button>
        <ul id="listaNotite"></ul>
    </div>

    <!-- Exercitiul 5 -->
    <div class="exercitiu">
        <h3>Exercitiul 5 - Cronometru cu pauza</h3>
        <h2 id="afisareTimer">00:00</h2>
        <button id="btnStart">Porneste</button>
        <button id="btnPauza">Pauza</button>
        <button id="btnResetTimer">Resetare</button>
    </div>

    <!-- Exercitiile 6 si 7 -->
    <div class="exercitiu">
        <h3>Exercitiile 6 si 7 - Dark Mode</h3>
        <p>Schimba aspectul paginii si salveaza tema aleasa.</p>
        <button id="btnDarkMode">Schimba tema</button>
    </div>

    <!-- Exercitiul 8 -->
    <div class="exercitiu">
        <h3>Exercitiul 8 - Lista de sarcini (To-Do List)</h3>
        <input type="text" id="textSarcina" placeholder="Introdu o sarcina">
        <button id="btnSarcina">Adauga sarcina</button>
        <ul id="listaSarcini"></ul>
    </div>

    <!-- Exercitiul 9 -->
    <div class="exercitiu">
        <h3>Exercitiul 9 - Informatii despre vreme</h3>
        <input type="text" id="oras" placeholder="Introdu orasul">
        <button id="btnVreme">Afiseaza vremea</button>
        <p id="rezultatVreme"></p>
    </div>

    <!-- Exercitiul 10 -->
    <div class="exercitiu">
        <h3>Exercitiul 10 - Citirea unui fisier JSON</h3>
        <button id="btnJSON">Citeste fisierul JSON</button>
        <div id="tabelJSON"></div>
    </div>
`;

// ==========================================
// EXERCITIUL 1 - SUMA A DOUA NUMERE
// ==========================================

document.getElementById("btnSuma").onclick = function() {

    let a = Number(prompt("Introdu primul numar:"));
    let b = Number(prompt("Introdu al doilea numar:"));

    if (isNaN(a) || isNaN(b)) {
        alert("Introdu numere valide!");
        return;
    }

    let suma = a + b;

    document.getElementById("rezultatSuma").textContent =
        "Suma numerelor este: " + suma;
};


// ==========================================
// EXERCITIUL 2 - FACTORIAL
// ==========================================

document.getElementById("btnFactorial").onclick = function() {

    let n = Number(prompt("Introdu un numar intreg pozitiv:"));

    if (!Number.isInteger(n) || n < 0 || n > 170) {
        alert("Introdu un numar intreg intre 0 si 170!");
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= n; i++) {
        factorial = factorial * i;
    }

    document.getElementById("rezultatFactorial").textContent =
        "Factorialul lui " + n + " este: " + factorial;
};


// ==========================================
// EXERCITIUL 3 - NUMARAREA VOCALELOR
// ==========================================

document.getElementById("btnVocale").onclick = function() {

    let text = prompt("Introdu un text:");

    if (text === null) return;

    let vocale = "aeiouăâî";
    let numar = 0;

    text = text.toLowerCase();

    for (let i = 0; i < text.length; i++) {

        if (vocale.includes(text[i])) {
            numar++;
        }
    }

    document.getElementById("rezultatVocale").textContent =
        "Textul contine " + numar + " vocale.";
};


// ==========================================
// EXERCITIUL 4 - CULOARE ALEATOARE
// ==========================================

document.getElementById("btnCuloare").onclick = function() {

    let rosu = Math.floor(Math.random() * 256);
    let verde = Math.floor(Math.random() * 256);
    let albastru = Math.floor(Math.random() * 256);

    let culoare = "rgb(" + rosu + "," + verde + "," + albastru + ")";

    document.body.style.backgroundColor = culoare;
};


// ==========================================
// EXERCITIUL 5 - CRONOMETRU AUTOMAT
// ==========================================

let secunde = 0;

setInterval(function() {

    secunde++;

    document.getElementById("secunde").textContent = secunde;

}, 1000);


// ==========================================
// EXERCITIUL 6 - ADAUGAREA IN LISTA
// ==========================================

document.getElementById("btnLista").onclick = function() {

    let text = prompt("Introdu textul elementului:");

    if (text === null || text.trim() === "") {
        return;
    }

    let element = document.createElement("li");

    element.textContent = text;

    document.getElementById("listaElemente").appendChild(element);
};


// ==========================================
// EXERCITIUL 7 - ASCUNDEREA PARAGRAFULUI
// ==========================================

document.getElementById("btnAscunde").onclick = function() {

    let paragraf = document.getElementById("paragraf");

    if (paragraf.style.display === "none") {
        paragraf.style.display = "block";
    } else {
        paragraf.style.display = "none";
    }
};


// ==========================================
// EXERCITIUL 8 - EFECT LA MOUSE
// ==========================================

let textMouse = document.getElementById("textMouse");

textMouse.onmouseover = function() {
    textMouse.style.color = "red";
};

textMouse.onmouseout = function() {
    textMouse.style.color = "black";
};


// ==========================================
// EXERCITIUL 9 - SLIDER DE IMAGINI
// ==========================================

let imagini = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600"
];

let indexImagine = 0;

setInterval(function() {

    indexImagine++;

    if (indexImagine >= imagini.length) {
        indexImagine = 0;
    }

    document.getElementById("imagineSlider").src =
        imagini[indexImagine];

}, 3000);


// ==========================================
// EXERCITIUL 10 - CALCULATOR
// ==========================================

let butoaneOperatii = document.querySelectorAll(".operatie");

butoaneOperatii.forEach(function(buton) {

    buton.onclick = function() {

        let a = Number(document.getElementById("numar1").value);
        let b = Number(document.getElementById("numar2").value);

        let operatie = buton.dataset.op;
        let rezultat;

        if (
            document.getElementById("numar1").value === "" ||
            document.getElementById("numar2").value === ""
        ) {
            alert("Introdu ambele numere!");
            return;
        }

        if (operatie === "+") {
            rezultat = a + b;
        }
        else if (operatie === "-") {
            rezultat = a - b;
        }
        else if (operatie === "*") {
            rezultat = a * b;
        }
        else if (operatie === "/") {

            if (b === 0) {
                alert("Impartirea la zero nu este permisa!");
                return;
            }

            rezultat = a / b;
        }

        document.getElementById("rezultatCalculator").textContent =
            "Rezultatul este: " + rezultat;
    };

});

// ==========================================
// SARCINA 2 - EXERCITIUL 1
// JOC DE GHICIRE A NUMARULUI
// ==========================================

let numarSecret = Math.floor(Math.random() * 100) + 1;

document.getElementById("btnGhicire").onclick = function() {

    let numar = Number(document.getElementById("ghicire").value);
    let rezultat = document.getElementById("rezultatGhicire");

    if (!Number.isInteger(numar) || numar < 1 || numar > 100) {
        rezultat.textContent = "Introdu un numar intre 1 si 100!";
    }
    else if (numar < numarSecret) {
        rezultat.textContent = "Numarul secret este mai mare!";
    }
    else if (numar > numarSecret) {
        rezultat.textContent = "Numarul secret este mai mic!";
    }
    else {
        rezultat.textContent = "Felicitari! Ai ghicit numarul!";
        numarSecret = Math.floor(Math.random() * 100) + 1;
    }
};


// ==========================================
// SARCINA 2 - EXERCITIUL 2
// CONTOR DE CLICK-URI
// ==========================================

let numarClickuri = 0;

document.getElementById("btnClick").onclick = function() {

    numarClickuri++;

    document.getElementById("contor").textContent = numarClickuri;
};

document.getElementById("btnResetClick").onclick = function() {

    numarClickuri = 0;

    document.getElementById("contor").textContent = numarClickuri;
};


// ==========================================
// SARCINA 2 - EXERCITIILE 3 SI 4
// SISTEM DE NOTITE CU STERGERE
// ==========================================

document.getElementById("btnNotita").onclick = function() {

    let input = document.getElementById("textNotita");
    let text = input.value.trim();

    if (text === "") {
        alert("Introdu o notita!");
        return;
    }

    let element = document.createElement("li");
    let butonStergere = document.createElement("button");

    element.textContent = text + " ";

    butonStergere.textContent = "Sterge";

    butonStergere.onclick = function() {
        element.remove();
    };

    element.appendChild(butonStergere);

    document.getElementById("listaNotite").appendChild(element);

    input.value = "";
};


// ==========================================
// SARCINA 2 - EXERCITIUL 5
// CRONOMETRU CU PORNIRE, PAUZA SI RESETARE
// ==========================================

let timp = 0;
let intervalTimer = null;

function actualizareTimer() {

    let minute = Math.floor(timp / 60);
    let secunde = timp % 60;

    let afisare =
        String(minute).padStart(2, "0") + ":" +
        String(secunde).padStart(2, "0");

    document.getElementById("afisareTimer").textContent = afisare;
}

document.getElementById("btnStart").onclick = function() {

    if (intervalTimer === null) {

        intervalTimer = setInterval(function() {

            timp++;

            actualizareTimer();

        }, 1000);
    }
};

document.getElementById("btnPauza").onclick = function() {

    clearInterval(intervalTimer);

    intervalTimer = null;
};

document.getElementById("btnResetTimer").onclick = function() {

    clearInterval(intervalTimer);

    intervalTimer = null;

    timp = 0;

    actualizareTimer();
};


// ==========================================
// SARCINA 2 - EXERCITIILE 6 SI 7
// DARK MODE CU LOCALSTORAGE
// ==========================================

function aplicaTema() {

    let tema = localStorage.getItem("tema") || "light";

    if (tema === "dark") {
        document.body.style.backgroundColor = "#202124";
        document.body.style.color = "white";
    }
    else {
        document.body.style.backgroundColor = "#f1f4f9";
        document.body.style.color = "#263238";
    }

    document.querySelectorAll("section, .exercitiu").forEach(function(element) {

        element.style.backgroundColor =
            tema === "dark" ? "#30343b" : "white";

        element.style.color =
            tema === "dark" ? "white" : "#263238";
    });
}

// Aplicam tema salvata la deschiderea paginii
aplicaTema();

document.getElementById("btnDarkMode").onclick = function() {

    let temaCurenta = localStorage.getItem("tema") || "light";

    let temaNoua = temaCurenta === "light" ? "dark" : "light";

    localStorage.setItem("tema", temaNoua);

    aplicaTema();
};


// ==========================================
// SARCINA 2 - EXERCITIUL 8
// TO-DO LIST CU LOCALSTORAGE
// ==========================================

let sarcini = JSON.parse(localStorage.getItem("sarcini")) || [];

function afisareSarcini() {

    let lista = document.getElementById("listaSarcini");

    lista.innerHTML = "";

    sarcini.forEach(function(sarcina, index) {

        let element = document.createElement("li");

        let casuta = document.createElement("input");

        casuta.type = "checkbox";
        casuta.checked = sarcina.terminata;

        casuta.onchange = function() {

            sarcini[index].terminata = casuta.checked;

            salvareSarcini();

            afisareSarcini();
        };

        let text = document.createElement("span");

        text.textContent = sarcina.text;

        if (sarcina.terminata) {
            text.style.textDecoration = "line-through";
        }

        let buton = document.createElement("button");

        buton.textContent = "Sterge";

        buton.onclick = function() {

            sarcini.splice(index, 1);

            salvareSarcini();

            afisareSarcini();
        };

        element.appendChild(casuta);
        element.appendChild(text);
        element.appendChild(buton);

        lista.appendChild(element);
    });
}

function salvareSarcini() {

    localStorage.setItem("sarcini", JSON.stringify(sarcini));
}

document.getElementById("btnSarcina").onclick = function() {

    let input = document.getElementById("textSarcina");

    let text = input.value.trim();

    if (text === "") {
        alert("Introdu o sarcina!");
        return;
    }

    sarcini.push({
        text: text,
        terminata: false
    });

    salvareSarcini();

    afisareSarcini();

    input.value = "";
};

afisareSarcini();

// ==========================================
// SARCINA 2 - EXERCITIUL 9
// PRELUAREA DATELOR DESPRE VREME CU FETCH()
// ==========================================

document.getElementById("btnVreme").onclick = async function() {

    let oras = document.getElementById("oras").value.trim();
    let rezultat = document.getElementById("rezultatVreme");

    if (oras === "") {
        alert("Introdu numele orasului!");
        return;
    }

    rezultat.textContent = "Se incarca datele...";

    try {

        // Cautam orasul
        let raspunsOras = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(oras) + "&count=1&language=ro&format=json"
        );

        let dateOras = await raspunsOras.json();

        if (!dateOras.results || dateOras.results.length === 0) {
            rezultat.textContent = "Orasul nu a fost gasit!";
            return;
        }

        let locatie = dateOras.results[0];

        // Preluam datele meteo
        let raspunsVreme = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            locatie.latitude +
            "&longitude=" +
            locatie.longitude +
            "&current=temperature_2m,relative_humidity_2m,wind_speed_10m"
        );

        let dateVreme = await raspunsVreme.json();

        let vreme = dateVreme.current;

        rezultat.innerHTML =
            "<strong>Oras:</strong> " + locatie.name + "<br>" +
            "<strong>Temperatura:</strong> " + vreme.temperature_2m +
            " °C<br>" +
            "<strong>Umiditate:</strong> " + vreme.relative_humidity_2m +
            " %<br>" +
            "<strong>Viteza vantului:</strong> " + vreme.wind_speed_10m +
            " km/h";

    }
    catch (eroare) {

        rezultat.textContent = "Eroare la preluarea datelor meteo.";

        console.error(eroare);
    }
};


// ==========================================
// SARCINA 2 - EXERCITIUL 10
// CITIREA UNUI FISIER JSON LOCAL
// ==========================================

document.getElementById("btnJSON").onclick = async function() {

    let tabel = document.getElementById("tabelJSON");

    try {

        // Citim fisierul JSON
        let raspuns = await fetch("date.json");

        if (!raspuns.ok) {
            throw new Error("Fisierul JSON nu a fost gasit!");
        }

        let date = await raspuns.json();

        // Cream tabelul HTML
        let html = `
            <table border="1" cellpadding="10" cellspacing="0">
                <tr>
                    <th>Nume</th>
                    <th>Varsta</th>
                    <th>Localitate</th>
                </tr>
        `;

        date.forEach(function(persoana) {

            html += `
                <tr>
                    <td>${persoana.nume}</td>
                    <td>${persoana.varsta}</td>
                    <td>${persoana.localitate}</td>
                </tr>
            `;

        });

        html += "</table>";

        tabel.innerHTML = html;

    }
    catch (eroare) {

        tabel.textContent = "Eroare: " + eroare.message;

        console.error(eroare);
    }
};
