const practice = document.querySelector(".listening");
const sign = practice.querySelector(".listening-art");
const finish = practice.querySelector(".listening-back");
const next = practice.querySelector(".listening-next");
const heading = practice.querySelector(".listening-prompt h3");
const guidance = practice.querySelector(".listening-prompt p");
const label = practice.querySelector(".listening-label");

const steps = [
  {
    name: "near",
    title: "Один звук рядом",
    text: "Прислушайтесь к ближайшему звуку. Это может быть шорох одежды или гул комнаты. Побудьте с ним. Заметив мысль о его источнике, вернитесь к самому звучанию.",
    action: "Расширить круг"
  },
  {
    name: "far",
    title: "Чуть дальше",
    text: "Оставьте ближний звук на краю внимания. Дайте проявиться чему-нибудь вдали: за дверью, за окном. Если вокруг тихо, послушайте эту тишину.",
    action: "Слушать всё вместе"
  },
  {
    name: "field",
    title: "Всё пространство",
    text: "Позвольте ближним и далёким звукам приходить и уходить вместе. Побудьте так немного. Когда захотите закончить, вновь почувствуйте опору под ногами.",
    action: "Завершить практику"
  }
];

let step = -1;

function completePractice() {
  step = -1;
  practice.dataset.stage = "done";
  heading.textContent = "Вернитесь к тому, что рядом.";
  guidance.textContent = "Оглянитесь и дайте взгляду остановиться на знакомом предмете. Такой момент слушания можно повторить по дороге или за чашкой чая.";
  label.textContent = "Послушать ещё раз";
  finish.hidden = true;
  next.hidden = false;
  sign.focus({preventScroll: true});
}

sign.addEventListener("click", () => {
  if (step === steps.length - 1) {
    completePractice();
    return;
  }
  const current = steps[++step];
  practice.dataset.stage = current.name;
  heading.textContent = current.title;
  guidance.textContent = current.text;
  label.textContent = current.action;
  next.hidden = true;
  finish.hidden = false;
  sign.classList.remove("gesture");
  requestAnimationFrame(() => requestAnimationFrame(() => sign.classList.add("gesture")));
});
finish.addEventListener("click", completePractice);
sign.hidden = false;
