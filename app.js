const businesses = [
  {
    label: "Фотограф",
    introduction: "фотограф",
    scenarios: [
      {
        question: "Что надеть, чтобы хорошо выглядеть в кадре?",
        partner: "Стилист",
        mapQuery: "имидж-консультант",
        idea: "Портрет с разбором образа",
        offer: "Перед деловой съёмкой клиент присылает стилисту фото гардероба. Стилист помогает выбрать образ, а вы подбираете под него фон и свет.",
        client: "получает готовый образ для фотосессии.",
        you: "тратите меньше времени на согласование одежды для съёмки.",
        them: "получает возможность продать консультацию.",
        invitation: "Занимаюсь бизнес-фотосессиями. Мои клиенты часто спрашивают, что надеть. Хочу предложить им перед съёмкой короткий разбор гардероба со стилистом. Вы поможете клиенту выбрать образ, а я заранее подберу под него фон и свет."
      },
      {
        question: "Можно сделать фото и сразу оформить страницу обо мне?",
        partner: "Веб-дизайнер",
        mapQuery: "веб-дизайн",
        idea: "Фотосессия для сайта эксперта",
        offer: "Веб-дизайнер заранее отмечает на макете, какие кадры понадобятся. Вы делаете снимки нужного формата и стиля.",
        client: "получает нужные фотографии с первой съёмки.",
        you: "заранее знаете, как технически надо выстроить съёмку.",
        them: "получает готовые фото для вёрстки и может предложить клиенту дизайн сайта.",
        invitation: "Снимаю деловые портреты. Хочу предложить вам совместный формат «фотосъёмка + дизайн» для работы с экспертами, которым нужна и фотосессия, и свой сайт."
      }
    ]
  },
  {
    label: "Пекарня",
    introduction: "представляю пекарню «__________»",
    scenarios: [
      {
        question: "Можно заказать обед, десерты и кофе для встречи или корпоратива в офисе?",
        partner: "Кейтеринг",
        mapQuery: "кейтеринг",
        idea: "Выездной обед с десертами и кофе",
        offer: "Пекарня готовит выпечку и десерты. Кейтеринг забирает их из пекарни, готовит горячие блюда, привозит весь заказ в офис, сервирует стол и подаёт кофе.",
        client: "получает обед, десерты и кофе к нужному времени одним заказом.",
        you: "получаете корпоративный заказ на выпечку и десерты.",
        them: "предлагает клиентам обед с выпечкой и десертами от пекарни.",
        invitation: "Хочу предложить вам совместный формат «выездной обед + десерты и кофе» для компаний, которые проводят деловые встречи или корпоративы в офисе. Мы готовим выпечку и десерты. Вы забираете их у нас, готовите горячие блюда, привозите весь заказ в офис, сервируете стол и подаёте кофе."
      },
      {
        question: "А можно отправить пирожные в подарок вместе с цветами?",
        partner: "Цветочная студия",
        mapQuery: "цветочные магазины",
        idea: "Букет и десерт с одной доставкой",
        offer: "Вы готовите коробку пирожных, а цветочная студия добавляет букет и открытку. Партнёры заранее согласуют передачу заказа и доставляют всё одним курьером.",
        client: "заказывает букет и пирожные вместе и получает их одной доставкой.",
        you: "продаёте наборы пирожных клиентам, которые выбирают подарок.",
        them: "дополняет букет десертом и предлагает покупателям готовый подарок.",
        invitation: "Мы собираем подарочные коробки с пирожными, и покупатели иногда хотят добавить цветы. Хочу предложить вам совместный формат «букет + десерт» с общей доставкой. Мы подготовим коробку, а вы добавите букет и открытку."
      }
    ]
  }
];

const byId = (id) => document.getElementById(id);
const drafts = new Map();
let businessIndex = 0;
let situationIndex = 0;
let revision = 0;
let animation;

function renderOptions(container, items, name, selected, onSelect) {
  container.replaceChildren(...items.map((item, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = name;
    input.checked = index === selected;
    input.addEventListener("change", () => onSelect(index));
    const text = document.createElement("span");
    text.textContent = item;
    label.append(input, text);
    return label;
  }));
}

function activeScenario() {
  return businesses[businessIndex].scenarios[situationIndex];
}

function draftKey() {
  return businessIndex + ":" + situationIndex;
}

function renderSituations() {
  const questions = businesses[businessIndex].scenarios.map((scenario) => scenario.question);
  renderOptions(byId("situations"), questions, "situation", situationIndex, (index) => {
    situationIndex = index;
    renderResult(true);
  });
}

function updatePartnerMap() {
  const city = byId("partner-city").value;
  const link = byId("partner-map");
  link.hidden = !city;
  if (city) {
    const query = encodeURIComponent(activeScenario().mapQuery);
    link.href = "https://2gis.ru/" + city + "/search/" + query;
  } else {
    link.removeAttribute("href");
  }
}

function renderResult(animate) {
  revision += 1;
  const data = activeScenario();
  const business = businesses[businessIndex];
  byId("owner").textContent = business.label;
  byId("you-role").textContent = "Вы — " + business.label.toLocaleLowerCase("ru") + ":";
  byId("partner-role").textContent = "Партнёр — " + data.partner.toLocaleLowerCase("ru") + ":";
  for (const field of ["partner", "idea", "offer", "client", "you", "them"]) {
    byId(field).textContent = data[field];
  }
  const invitation = "Здравствуйте! Я __________, " + business.introduction + ". "
    + data.invitation + " Как вам идея? Обсудим условия?";
  byId("draft").value = drafts.get(draftKey()) ?? invitation;
  updatePartnerMap();
  byId("copy").disabled = !byId("draft").value.trim();
  byId("copy-status").textContent = "";
  if (animate) {
    byId("announcement").textContent = "Партнёр — " + data.partner + ". Идея — " + data.idea + ".";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation?.cancel();
      animation = byId("result-content").animate(
        [{ opacity: 0.45, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 230, easing: "ease-out" }
      );
    }
  }
}

renderOptions(byId("businesses"), businesses.map((business) => business.label), "business", 0, (index) => {
  businessIndex = index;
  situationIndex = 0;
  renderSituations();
  renderResult(true);
});
renderSituations();
renderResult(false);

byId("partner-city").addEventListener("change", updatePartnerMap);

byId("partner-search-toggle").addEventListener("click", () => {
  const panel = byId("partner-search");
  panel.hidden = !panel.hidden;
  byId("partner-search-toggle").setAttribute("aria-expanded", String(!panel.hidden));
  if (!panel.hidden) byId("partner-city").focus();
});

byId("invitation-toggle").addEventListener("click", () => {
  const invitation = byId("invitation");
  invitation.hidden = !invitation.hidden;
  byId("invitation-toggle").setAttribute("aria-expanded", String(!invitation.hidden));
  if (!invitation.hidden) byId("draft").focus();
});

byId("draft").addEventListener("input", (event) => {
  revision += 1;
  drafts.set(draftKey(), event.target.value);
  byId("copy").disabled = !event.target.value.trim();
  byId("copy-status").textContent = "";
});

byId("copy").addEventListener("click", async () => {
  const draft = byId("draft");
  const currentRevision = revision;
  try {
    await navigator.clipboard.writeText(draft.value);
    if (revision === currentRevision) byId("copy-status").textContent = "Текст скопирован";
  } catch {
    if (revision !== currentRevision) return;
    draft.focus();
    draft.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      // The selected text remains available for manual copying.
    }
    byId("copy-status").textContent = copied ? "Текст скопирован" : "Текст выделен. Скопируйте его вручную.";
    if (copied) byId("copy").focus();
  }
});
