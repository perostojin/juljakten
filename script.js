// Juljakten – 5 steg. QR-koder pekar på: index.html?step=1, ?step=2 osv.
// När rätt svar skrivs in avslöjas nästa ledtråd.
//
// Anpassa "hint" (platsen där nästa QR-kod ligger) så att det passar ert hem.

const steps = [
  {
    title: "Gåta 1",
    riddle:
      "Jag står där julen glittrar mest, jag bär kulor och en stjärna i fest. Vad är jag?",
    answers: ["gran", "julgran", "granen"],
    hint: "Nästa QR-kod ligger: Badrumsskåpet 🕵️"
  },
  {
    title: "Gåta 2",
    riddle:
      "Jag är liten och röd, ibland med skägg så grått. Jag kommer med paket när kvällen blir blått. Vem är jag?",
    answers: ["tomte", "jultomten", "tomten"],
    hint: "Nästa QR-kod ligger: Soffan 🕵️"
  },
  {
    title: "Gåta 3",
    riddle:
      "Jag är brun och kryddig, ofta formad med ben. Jag försvinner snabbt när någon tar en. Vad är jag?",
    answers: ["pepparkaka", "pepparkakor", "pepparkakan"],
    hint: "Nästa QR-kod ligger: Tvättstugan 🕵️"
  },
  {
    title: "Gåta 4",
    riddle:
      "Jag lyser utan att vara sol, jag värmer utan att vara spis. Jag står ofta i fönster och sprider julens frid. Vad är jag?",
    answers: ["ljus", "stearinljus", "ljuset", "värmeljus"],
    hint: "SISTA QR-koden ligger: Köket 🕵️"
  },
  {
    title: "Gåta 5",
    riddle:
      "Jag är inte en plats och inte ett djur, men jag betyder: här är slutet på er tur. Skriv ordet som betyder 'målet'!",
    answers: ["skatt", "skatten", "målet", "final"],
    hint: "FINAL: Paketen finns gömda här: Vinden 🎁"
  },
  {
    title: "Gåta 6 – Finalen",
    riddle:
      "Haha, lurade er 😄\n\n" +
      "Det fanns inga paket här – bara ett brev.\n\n" +
      "Men lugn… detta är den SISTA gåtan.\n\n" +
      "Jag står stilla men kan ta er långt.\n" +
      "Jag har hjul men inga ben.\n" +
      "Bakom mig finns plats för stora saker.\n\n" +
      "Vad är jag?",
    answers: ["bil", "bilen"],
    hint:
      "🎁 FINAL: Paketen finns i bilen, ut och leta i bilen. 🚗"
  }
];

function normalize(s) {
  return (s || "")
    .trim()
    .toLowerCase()
    .replaceAll("å", "a")
    .replaceAll("ä", "a")
    .replaceAll("ö", "o");
}

function getStepFromUrl() {
  const url = new URL(window.location.href);
  const n = Number(url.searchParams.get("step") || "1");
  if (!Number.isFinite(n)) return 1;
  return Math.min(Math.max(n, 1), steps.length);
}

const stepNum = getStepFromUrl();
const step = steps[stepNum - 1];

const stepBadge = document.getElementById("stepBadge");
const riddleTitle = document.getElementById("riddleTitle");
const riddleText = document.getElementById("riddleText");
const form = document.getElementById("answerForm");
const input = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");
const successBox = document.getElementById("successBox");
const successText = document.getElementById("successText");
const resetBtn = document.getElementById("resetBtn");

stepBadge.textContent = `Steg ${stepNum} av ${steps.length}`;
riddleTitle.textContent = step.title;
riddleText.textContent = step.riddle;

function setFeedback(msg, type) {
  feedback.textContent = msg;
  feedback.classList.remove("ok", "no");
  if (type) feedback.classList.add(type);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const given = normalize(input.value);
  const ok = step.answers.some(a => normalize(a) === given);

  if (!ok) {
    setFeedback("Inte riktigt… testa igen!", "no");
    input.select();
    return;
  }

  // Rätt!
  setFeedback("Rätt svar!", "ok");
  successText.textContent = step.hint;

  successBox.classList.remove("hidden");
  form.classList.add("hidden");
});

resetBtn.addEventListener("click", () => {
  // Starta om till steg 1
  window.location.href = "?step=1";
});

const snowContainer = document.getElementById("snow");

for (let i = 0; i < 70; i++) {
  const snowflake = document.createElement("div");
  snowflake.className = "snowflake";
  snowflake.textContent = "❄";

  snowflake.style.left = Math.random() * 100 + "vw";
  snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
  snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";
  snowflake.style.animationDelay = Math.random() * 5 + "s";

  snowContainer.appendChild(snowflake);
}
