// date au debut 
const aujourdHui = new Date();
const options = { weekday:'long', day:'numeric', month:'long' };
document.getElementById('date-du-jour').textContent = aujourdHui.toLocaleDateString('fr-FR', options);

// seance du jour (textes d'accueil)
const numeroJour = aujourdHui.getDay();

const message = [
    "Repos",
    "Haut du corps A",
    "Bas du corps A",
    "Repos",
    "Haut du corps B",
    "Bas du corps B",
    "Repos"
];
document.getElementById('seance-du-jour').textContent = message[numeroJour];
document.getElementById('seance-du-jour2').textContent = message[numeroJour];

const message2 = [
    "Repos. Grandit et récupère",
    "45min · 6 exercices",
    "45min · 5 exercices",
    "Repos. Grandit et récupère",
    "45min · 6 exercices",
    "45min · 4 exercices",
    "Repos. Grandit et récupère"
];
document.getElementById('temps-seance').textContent = message2[numeroJour];

const message3 = [
    "Repos",
    "Repos",
    "Haut du corps A",
    "Bas du corps A",
    "Repos",
    "Haut du corps B",
    "Bas du corps B"
];
document.getElementById('last-seance').textContent = message3[numeroJour];

const message4 = [
    "Hier · Repos",
    "Hier · Repos",
    "Hier · 6 exercices",
    "Hier · 5 exercices",
    "Hier · Repos",
    "Hier · 6 exercices",
    "Hier · 4 exercices"
];
document.getElementById('last-seance-description').textContent = message4[numeroJour];

// Gestion de la navbar et des séances
const bottomBar = document.querySelector('.bottombar');

let exercicesAujourdhui = [];
let index = 0;

// Tes listes d'exercices par jour
const planningSeances = {
    1: [ // LUNDI
        { nom: "Développé couché", reps: "4x12", img: "dev-coucher.jpg" },
        { nom: "Rowing Unilatéral", reps: "4x12", img: "rowing.jpg" },
        { nom: "Développé Militaire", reps: "3x12", img: "dev-militaire.jpg" },
        { nom: "Élévations Latérales", reps: "4x15", img: "https://julienquaglierini.com/wp-content/uploads/2018/08/elevations-laterales.jpg" },
        { nom: "Curl Biceps Supination", reps: "3x12", img: "https://training.fit/wp-content/uploads/2018/12/bizepscurls-800x448.png" },
        { nom: "Extension Triceps Tête", reps: "3x12", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWOPrfxMyW_lHJ-fqqrySyBwt_wgvgeOtN5ZhYmlAyfw&s=10" }
    ],
    2: [ // MARDI
        { nom: "Goblet Squat", reps: "4x12", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZj2oWS12G7gYuFxWju6mVJqXI3DSuqJkObUJNTh4kOA&s=10" },
        { nom: "Soulevé de Terre JT", reps: "4x12", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWZwPhCNekbj1MBnsBtxcsV0-rrXVeam6QtMLzydZgZVgUGfLTV_9vrMqS&s=10" },
        { nom: "Fentes Arrière", reps: "3x10 /jambe", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOnTCyYt-jX_lXn0Kw1ItDFBPpCk5EzQbGqsRKIxeu7xomLj9ZN026mSI&s=10" },
        { nom: "Wrist Curls (Poignets)", reps: "3x15", img: "https://weighttraining.guide/wp-content/uploads/2017/06/seated-dumbbell-wrist-curl-resized.png" },
        { nom: "Gainage Planche", reps: "3x45-60s", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Mrdc-HBuUF-Vdr8I7hbaJZdwiTelWXXqxquDxLdweQ&s=10" }
    ],
    3: [ // MERCREDI
        { nom: "Repos Total", reps: "Récupère bien !", img: "repos.jpg" }
    ],
    4: [ // JEUDI
        { nom: "Pull-Over au sol", reps: "3x10-12", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlNVlEwSLngj0kn3V-BEUjGlYGgitdd2uqq9aVKalTYg&s=10" },
        { nom: "Rowing", reps: "4x12", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB4ZiZNReRGkJEEkivsLlJhlzcw5gpY8gSQU0Ve6pV8w&s=10" },
        { nom: "Élévations Latérales", reps: "4x15", img: "https://julienquaglierini.com/wp-content/uploads/2018/08/elevations-laterales.jpg" },
        { nom: "Pompes Mains Serrées", reps: "3xMax", img: "https://www.fitadium.com/img/cms/Bodyweight/02591101-Close-Grip-Push-up_Upper-Arms_small.png" },
        { nom: "Curl Marteau", reps: "4x10-12", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFVJ46VTHbUSKJTKHWzgDw7xggOh7Qoxqcf4Q2xsPvWxqvSFU0DrI2dxWb&s=10" },
        { nom: "Curl Pronation", reps: "3x12-15", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQrwr9fBFSV0QUvax2pgHwSFIgQfL60OVTISaikRA0gr49xXzZ9s6JXmbu&s=10" }
    ],
    5: [ // VENDREDI
        { nom: "Squat Bulgare", reps: "3x8-10 /jambe", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvqYoAUcJw7AJFTsfPMGVAMz4enh2LFlb7w-0p6RcJdQ&s=10" },
        { nom: "Hip Thrust au sol", reps: "4x10-12", img: "https://www.docteur-fitness.com/wp-content/uploads/2021/12/hips-thrust-fessiers.jpg" },
        { nom: "Marche du Fermier", reps: "4x45s", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm_nF0_K0jlLCzYBFTn80ieihNhoyn78TbEKZwVpWcZg&s=10" },
        { nom: "Crunchs", reps: "3x15-20", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFjuxk6Nkc44F9wVt3cApm2XvUJ2JyCeFfkbwvZKaQgQ&s=10" }
    ],
    6: [ // SAMEDI
        { nom: "Repos Total", reps: "Profite de ton week-end", img: "repos.jpg" }
    ],
    0: [ // DIMANCHE
        { nom: "Repos Total", reps: "Prépare la semaine", img: "repos.jpg" }
    ]
};

// Afficher l'exercice actuel
function afficherExercice() {
    const exo = exercicesAujourdhui[index];
    if (exo) {
        document.getElementById('nom-exo').innerText = exo.nom;
        document.getElementById('reps-exo').innerText = exo.reps;
        document.getElementById('img-exo').src = exo.img;
    }
}

// Quand on clique sur "Démarrer"
function lancerSeance() {
    bottomBar.style.display = 'none'; // Cache la navbar
    
    const jourActuel = new Date().getDay();
    exercicesAujourdhui = planningSeances[jourActuel] || planningSeances[0];
    index = 0; // Remet au premier exercice
    afficherExercice(); // Affiche le premier exo direct
}

// Quand on clique sur "Retour"
function quitterSeance() {
    bottomBar.style.display = 'flex'; // Remet la navbar
}

// Passer à l'exercice suivant
function exerciceSuivant() {
    if (index < exercicesAujourdhui.length - 1) {
        index++;
        afficherExercice();
    } else {
        alert("Séance terminée ! Bien joué.");
        verifierStreak();  
        quitterSeance();
        window.location.hash = "#accueil"; // Revient à l'accueil
    }
}


let streak = localStorage.getItem('streakCount') ? parseInt(localStorage.getItem('streakCount')) : 0;
document.getElementById('streak-text').innerText = streak + " jours";

function verifierStreak() {
    const aujourdHuiStr = new Date().toDateString();
    const derniereDate = localStorage.getItem('lastDate');

    // Si on a déjà validé aujourd'hui, on fait rien
    if (derniereDate === aujourdHuiStr) return;

    let hier = new Date();
    hier.setDate(hier.getDate() - 1);
    let hierStr = hier.toDateString();

    if (derniereDate === hierStr) {
        streak++; 
    } else {
        streak = 0  ; 
    }

    // Sauvegarde dans le navigateur
    localStorage.setItem('streakCount', streak);
    localStorage.setItem('lastDate', aujourdHuiStr);

    // Met à jour l'affichage sur la page d'accueil
    document.getElementById('streak-text').innerText = streak + " jours";
}


const derniereDate = localStorage.getItem('lastDate');
const aujourdHuiStr = new Date().toDateString();

if (derniereDate) {
    let hier = new Date();
    hier.setDate(hier.getDate() - 1);
    let hierStr = hier.toDateString();

    // Si la dernière séance n'est ni aujourd'hui ni hier, tu as raté un jour -> Reset à 0
    if (derniereDate !== aujourdHuiStr && derniereDate !== hierStr) {
        streak = 0;
        localStorage.setItem('streakCount', streak);
    }
}

// On affiche le streak direct sur la page d'accueil
document.getElementById('streak-text').innerText = streak + " jours";

function activerNotifications() {
    if (!("Notification" in window)) {
        console.log("Notifs non supportées ici.");
        return;
    }

    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            console.log("Notifs activées !");
            new Notification("Athly", {
                body: "Les rappels sont activés.",
                icon: "streak.png"
            });
        } else {
            console.log("Notifs refusées.");
        }
    });
}

function telechargerICS() {
    // 18h00 en heure locale Europe/Paris (prochains lundis, mardis, jeudis, vendredis)
    const evenements = [
        { uid: "athly-mo@local", start: "20261228T180000", day: "MO", titre: "Athly — Haut du corps A", desc: "45min · 6 exercices" },
        { uid: "athly-tu@local", start: "20261229T180000", day: "TU", titre: "Athly — Bas du corps A", desc: "45min · 5 exercices" },
        { uid: "athly-th@local", start: "20261231T180000", day: "TH", titre: "Athly — Haut du corps B", desc: "45min · 6 exercices" },
        { uid: "athly-fr@local", start: "20270101T180000", day: "FR", titre: "Athly — Bas du corps B", desc: "45min · 4 exercices" }
    ];

    const blocs = evenements.map(ev => [
        "BEGIN:VEVENT",
        `UID:${ev.uid}`,
        "DTSTAMP:20261225T170000Z",
        `DTSTART;TZID=Europe/Paris:${ev.start}`,
        "DURATION:PT45M",
        `RRULE:FREQ=WEEKLY;BYDAY=${ev.day}`,
        `SUMMARY:${ev.titre}`,
        `DESCRIPTION:${ev.desc}`,
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:Rappel séance Athly",
        "TRIGGER:-PT10M",
        "END:VALARM",
        "END:VEVENT"
    ].join("\r\n")).join("\r\n");

    const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Athly//Workout//FR",
        blocs,
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "athly-seances.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
}
