const treats = [
  { id: "coffee", title: "Coffee date", subtitle: "A cute café, a cozy cup & a long yap.", icon: "☕", tag: "CAFFEINE ERA", kind: "treat" },
  { id: "matcha", title: "Matcha moment", subtitle: "Iced, dreamy, extra photogenic.", icon: "🍵", tag: "GREEN GIRL", kind: "treat" },
  { id: "sushi", title: "Sushi night", subtitle: "Your favorite rolls. No sharing required.", icon: "🍣", tag: "ROLL MODEL", kind: "treat" },
  { id: "dessert", title: "Dessert mission", subtitle: "Cake, waffles, or whatever looks cute.", icon: "🍰", tag: "SWEET TOOTH", kind: "treat" }
];
const outings = [
  { id: "bibliotheca", title: "Bibliotheca Alexandrina", subtitle: "Sea views, cool exhibits & a culture-girl day.", icon: "📚", tag: "ALEXANDRIA · THE LIBRARY", kind: "outing" },
  { id: "qaitbay", title: "Qaitbay Citadel", subtitle: "Harbor views and a gorgeous old-fort wander.", icon: "🏰", tag: "ALEXANDRIA · THE HARBOR", kind: "outing" },
  { id: "montaza", title: "Montaza Gardens", subtitle: "A palace garden stroll by the Mediterranean.", icon: "🌴", tag: "ALEXANDRIA · MONTAZA", kind: "outing" },
  { id: "stanley", title: "Stanley & the Corniche", subtitle: "Bridge views, sea breeze & a sunset walk.", icon: "🌉", tag: "ALEXANDRIA · CORNICHE", kind: "outing" },
  { id: "maamoura", title: "Maamoura beach day", subtitle: "Sand, sunshine & snacks by the sea.", icon: "🐚", tag: "ALEXANDRIA · BEACH DAY", kind: "outing" },
  { id: "jewelry-museum", title: "Royal Jewelry Museum", subtitle: "A pretty palace, sparkling treasures & photos.", icon: "💎", tag: "ALEXANDRIA · ZIZINIA", kind: "outing" }
];
const allWishes = [...treats, ...outings];
const state = { selected: null, soundOn: true };
const treatGrid = document.querySelector("#treat-grid");
const outingGrid = document.querySelector("#outing-grid");
const audio = document.querySelector("#wish-chime");
const sendLink = document.querySelector("#send-wish");
const copyButton = document.querySelector("#copy-wish");
const noteField = document.querySelector("#wish-note");
const handoff = document.querySelector("#handoff");

function cardMarkup(wish) {
  return `<button class="wish-card" type="button" data-wish="${wish.id}" aria-pressed="false">
    <span class="wish-top"><span class="wish-tag">${wish.tag}</span><span class="wish-check">↗</span></span>
    <span class="wish-emoji" aria-hidden="true">${wish.icon}</span>
    <span class="wish-title">${wish.title}</span>
    <span class="wish-subtitle">${wish.subtitle}</span>
    <span class="wish-bottom">PICK THIS <span>✳</span></span>
  </button>`;
}
treatGrid.innerHTML = treats.map(cardMarkup).join("");
outingGrid.innerHTML = outings.map(cardMarkup).join("");

document.querySelectorAll(".wish-card").forEach((button) => {
  button.addEventListener("click", () => chooseWish(allWishes.find((wish) => wish.id === button.dataset.wish)));
});

document.querySelector("#surprise").addEventListener("click", () => {
  const wish = allWishes[Math.floor(Math.random() * allWishes.length)];
  chooseWish(wish);
  document.querySelector(wish.kind === "treat" ? "#treats" : "#outings").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelector("#sound-toggle").addEventListener("click", (event) => {
  state.soundOn = !state.soundOn;
  const button = event.currentTarget;
  button.setAttribute("aria-pressed", String(state.soundOn));
  button.textContent = state.soundOn ? "◖))  SOUND ON" : "◖×  SOUND OFF";
});

function chooseWish(wish) {
  if (!wish) return;
  state.selected = wish;
  handoff.hidden = true;
  document.querySelectorAll(".wish-card").forEach((button) => {
    const selected = button.dataset.wish === wish.id;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
    button.querySelector(".wish-check").textContent = selected ? "✓" : "↗";
    button.querySelector(".wish-bottom").firstChild.textContent = selected ? "THIS ONE! " : "PICK THIS ";
  });
  document.querySelector("#receipt-title").innerHTML = "IT’S A<br><span>YES, PLEASE.</span>";
  document.querySelector("#receipt-description").innerHTML = `<b>${wish.icon} ${wish.title}</b><br>${wish.subtitle}`;
  sendLink.classList.remove("disabled");
  sendLink.setAttribute("aria-disabled", "false");
  copyButton.hidden = false;
  updateWhatsAppLink();
  if (state.soundOn) {
    audio.currentTime = 0;
    audio.play().catch(() => { /* Some browsers may block audio until another tap. */ });
  }
}

function updateWhatsAppLink() {
  if (!state.selected) return;
  const wish = state.selected;
  const body = `Happy birthday, Farida! Here's the wish she picked:\n\n${wish.title} — ${wish.subtitle}\nCategory: ${wish.kind === "treat" ? "Treat" : "Alexandria outing"}${noteField.value.trim() ? `\n\nA little note from Farida: ${noteField.value.trim()}` : ""}\n\nSent from Farida's Birthday Wishworld 💗`;
  sendLink.href = `https://wa.me/201008292234?text=${encodeURIComponent(body)}`;
}
noteField.addEventListener("input", updateWhatsAppLink);
sendLink.addEventListener("click", (event) => {
  if (!state.selected) {
    event.preventDefault();
    return;
  }
  handoff.hidden = false;
});
copyButton.addEventListener("click", async () => {
  if (!state.selected) return;
  const wish = state.selected;
  const text = `Farida's birthday wish: ${wish.title} — ${wish.subtitle}${noteField.value.trim() ? `\nNote: ${noteField.value.trim()}` : ""}`;
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "✓  COPIED!";
    window.setTimeout(() => { copyButton.textContent = "▢  COPY WISH"; }, 1800);
  } catch {
    copyButton.textContent = "COPY NOT AVAILABLE";
  }
});
