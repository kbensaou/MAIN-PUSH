
const questions = {
    html: [
        {
            question: "Que signifie HTML ?",
            answers: [
                "HyperText Markup Language",
                "HighText Machine Language",
                "Hyper Transfer Main Language",
                "Home Tool Markup Language"
            ],
            correct: 0
        },
        {
            question: "Quelle balise permet de créer un paragraphe ?",
            answers: ["<h1>", "<p>", "<div>", "<span>"],
            correct: 1
        },
        {
            question: "Quelle balise permet d'ajouter une image ?",
            answers: ["<image>", "<picture>", "<img>", "<src>"],
            correct: 2
        },
        {
            question: "Quel attribut définit la destination d'un lien ?",
            answers: ["src", "href", "link", "target"],
            correct: 1
        },
        {
            question: "Quelle balise contient le contenu principal d'une page ?",
            answers: ["<head>", "<footer>", "<main>", "<title>"],
            correct: 2
        }
    ],

    css: [
        {
            question: "Que signifie CSS ?",
            answers: [
                "Computer Style Sheets",
                "Cascading Style Sheets",
                "Creative Style System",
                "Colorful Style Sheets"
            ],
            correct: 1
        },
        {
            question: "Quelle propriété change la couleur du texte ?",
            answers: ["background", "font-size", "color", "text-style"],
            correct: 2
        },
        {
            question: "Quelle propriété change la couleur de fond ?",
            answers: ["background-color", "color", "border", "display"],
            correct: 0
        },
        {
            question: "Comment sélectionner une classe CSS ?",
            answers: ["#nom", ".nom", "nom", "*nom"],
            correct: 1
        },
        {
            question: "Quelle propriété permet d'utiliser Flexbox ?",
            answers: ["position", "float", "display: flex", "align"],
            correct: 2
        }
    ],

    javascript: [
        {
            question: "Quel mot-clé permet de déclarer une variable modifiable ?",
            answers: ["const", "let", "static", "define"],
            correct: 1
        },
        {
            question: "Comment afficher un message dans la console ?",
            answers: [
                "print()",
                "console.log()",
                "echo()",
                "display()"
            ],
            correct: 1
        },
        {
            question: "Quel opérateur teste l'égalité stricte ?",
            answers: ["=", "==", "===", "!="],
            correct: 2
        },
        {
            question: "Comment déclarer une fonction ?",
            answers: [
                "function maFonction()",
                "def maFonction()",
                "func maFonction()",
                "create maFonction()"
            ],
            correct: 0
        },
        {
            question: "Quelle méthode ajoute un élément à la fin d'un tableau ?",
            answers: ["pop()", "shift()", "push()", "slice()"],
            correct: 2
        }
    ],

    web: [
        {
            question: "Quel langage structure une page Web ?",
            answers: ["CSS", "HTML", "JavaScript", "Python"],
            correct: 1
        },
        {
            question: "Quel langage permet de styliser une page Web ?",
            answers: ["HTML", "C", "CSS", "SQL"],
            correct: 2
        },
        {
            question: "Quel langage permet de rendre une page interactive ?",
            answers: ["JavaScript", "HTML", "CSS", "XML"],
            correct: 0
        },
        {
            question: "Que signifie HTTP ?",
            answers: [
                "HyperText Transfer Protocol",
                "High Transfer Text Program",
                "Hyper Tool Transfer Process",
                "Home Text Transfer Protocol"
            ],
            correct: 0
        },
        {
            question: "Quel élément permet au navigateur de demander une ressource Web ?",
            answers: ["Une requête HTTP", "Un fichier CSS", "Une variable", "Une balise h1"],
            correct: 0
        }
    ]
};