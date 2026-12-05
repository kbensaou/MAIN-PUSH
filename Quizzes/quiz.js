const NB_QUESTIONS = 10;
const DUREE_QUIZ = 180;

function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function saveQuizResult(module, quizId, score, totalQuestions) {
  let results = JSON.parse(
    localStorage.getItem("webquiz_results") || "{}"
  );

  results[module] = results[module] || {};

  results[module][quizId] = {
    score: score,
    total: totalQuestions
  };

  localStorage.setItem("webquiz_results", JSON.stringify(results));
}

function startQuiz(cle) {
  const conteneur = document.getElementById("quiz");
  const banque = QUESTIONS[cle];

  if (!banque || banque.length === 0) {
    conteneur.textContent = "Aucune question trouvée pour : " + cle;
    return;
  }

  const questions = melanger(banque).slice(0, NB_QUESTIONS);

  let index = 0;
  let score = 0;
  let tempsRestant = DUREE_QUIZ;
  let minuteur = null;
  let reponses = [];
  let resultatEnregistre = false;

  function formaterTemps(s) {
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return m + ":" + sec;
  }

  function lancerMinuteur() {
    minuteur = setInterval(() => {
      tempsRestant--;
      const el = document.getElementById("timer");

      if (el) {
        el.textContent = formaterTemps(tempsRestant);
        if (tempsRestant <= 30) el.classList.add("urgent");
      }

      if (tempsRestant <= 0) {
        clearInterval(minuteur);
        afficherResultat(true);
      }
    }, 1000);
  }

  function afficherQuestion() {
    const data = questions[index];
    conteneur.innerHTML = "";

    const entete = document.createElement("div");
    entete.className = "quiz-top";

    const progression = document.createElement("span");
    progression.className = "quiz-progress";
    progression.textContent = "Question " + (index + 1) + " / " + questions.length;

    const timer = document.createElement("span");
    timer.id = "timer";
    timer.className = "quiz-timer" + (tempsRestant <= 30 ? " urgent" : "");
    timer.textContent = formaterTemps(tempsRestant);

    entete.append(progression, timer);

    const barre = document.createElement("div");
    barre.className = "progress-bar";

    const remplissage = document.createElement("div");
    remplissage.className = "progress-fill";
    remplissage.style.width = ((index + 1) / questions.length) * 100 + "%";

    barre.appendChild(remplissage);

    const titre = document.createElement("h3");
    titre.className = "question";
    titre.textContent = data.q;

    const liste = document.createElement("div");
    liste.className = "options";

    const options = data.o.map((texte, i) => ({
      texte,
      correcte: i === data.a
    }));

    const optionsMelangees = melanger(options);

    const boutonSuivant = document.createElement("button");
    boutonSuivant.className = "btn-next";
    boutonSuivant.textContent = index === questions.length - 1 ? "Voir le résultat" : "Suivant";
    boutonSuivant.style.display = "none";

    boutonSuivant.onclick = () => {
      index++;
      if (index < questions.length) afficherQuestion();
      else afficherResultat(false);
    };

    optionsMelangees.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.textContent = opt.texte;

      btn.onclick = () => {
        liste.querySelectorAll(".option").forEach((b, k) => {
          b.disabled = true;
          if (optionsMelangees[k].correcte) b.classList.add("correct");
        });

        if (opt.correcte) {
          score++;
        } else {
          btn.classList.add("wrong");
        }

        reponses.push({
          q: data.q,
          choix: opt.texte,
          bonne: data.o[data.a],
          ok: opt.correcte
        });

        boutonSuivant.style.display = "inline-block";
      };

      liste.appendChild(btn);
    });

    conteneur.append(entete, barre, titre, liste, boutonSuivant);
  }

  function afficherResultat(tempsEcoule) {
    if (resultatEnregistre) return;
    resultatEnregistre = true;

    clearInterval(minuteur);

   const module = cle.startsWith("html")
    ? "html"
    : cle.startsWith("css")
      ? "css"
      : cle.startsWith("js")
        ? "js"
        : "web";
    saveQuizResult(module, cle, score, questions.length);

    conteneur.innerHTML = "";

    const boite = document.createElement("div");
    boite.className = "result";

    const titre = document.createElement("h3");
    titre.textContent = tempsEcoule ? "Temps écoulé !" : "Quiz terminé !";

    const note = document.createElement("p");
    note.className = "score";
    note.textContent = "Score : " + score + " / " + questions.length;

    const tempsUtilise = DUREE_QUIZ - tempsRestant;
    const temps = document.createElement("p");
    temps.textContent = "Temps utilisé : " + formaterTemps(tempsUtilise);

    boite.append(titre, note, temps);

    const erreurs = reponses.filter((r) => !r.ok);

    if (erreurs.length > 0) {
      const sousTitre = document.createElement("h4");
      sousTitre.textContent = "À revoir :";
      boite.appendChild(sousTitre);

      erreurs.forEach((r) => {
        const bloc = document.createElement("div");
        bloc.className = "review";

        const q = document.createElement("p");
        q.className = "review-q";
        q.textContent = r.q;

        const ton = document.createElement("p");
        ton.className = "review-wrong";
        ton.textContent = "Ta réponse : " + r.choix;

        const bonne = document.createElement("p");
        bonne.className = "review-right";
        bonne.textContent = "Bonne réponse : " + r.bonne;

        bloc.append(q, ton, bonne);
        boite.appendChild(bloc);
      });
    }

    // AJOUT : Afficher les questions non répondues si le temps est écoulé
    if (tempsEcoule) {
      const nonRepondues = questions.filter((question) =>
        !reponses.some((reponse) => reponse.q === question.q)
      );

      if (nonRepondues.length > 0) {
        const sousTitre = document.createElement("h4");
        sousTitre.textContent = "Questions non répondues :";
        boite.appendChild(sousTitre);

        nonRepondues.forEach((question) => {
          const bloc = document.createElement("div");
          bloc.className = "review";

          const ligne = document.createElement("div");
          ligne.className = "review-question-line";

          const q = document.createElement("p");
          q.className = "review-q";
          q.textContent = question.q;

          const label = document.createElement("span");
          label.className = "badge-unanswered";
          label.textContent = "Non répondue";

          ligne.append(q, label);
          bloc.appendChild(ligne);

          boite.appendChild(bloc);
        });
      }
    }

    const rejouer = document.createElement("button");
    rejouer.className = "btn-next";
    rejouer.textContent = "Rejouer";
    rejouer.onclick = () => startQuiz(cle);

    const retour = document.createElement("a");
    retour.className = "btn-next";
    retour.href = "quiz-dash.html";
    retour.textContent = "Retour au dashboard";

    boite.append(rejouer, retour);
    conteneur.appendChild(boite);
  }

  afficherQuestion();
  lancerMinuteur();
}