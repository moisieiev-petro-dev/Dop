const layouts = {
  en: "`1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./~!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:\"ZXCVBNM<>?",
  uk: "'1234567890-=йцукенгшщзхї\\фівапролджєячсмитьбю.₴!\"№;%:?*()_+ЙЦУКЕНГШЩЗХЇ/ФІВАПРОЛДЖЄЯЧСМИТЬБЮ,",
  ru: "ё1234567890-=йцукенгшщзхъ\\фывапролджэячсмитьбю.Ё!\"№;%:?*()_+ЙЦУКЕНГШЩЗХЪ/ФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,"
};

function buildTable(from, to) {
  const table = {};
  for (let i = 0; i < from.length; i++) {
    table[from[i]] = to[i];
  }
  return table;
}

const conversionTables = {
  "en-uk": buildTable(layouts.en, layouts.uk),
  "uk-en": buildTable(layouts.uk, layouts.en),
  "en-ru": buildTable(layouts.en, layouts.ru),
  "ru-en": buildTable(layouts.ru, layouts.en),
  "uk-ru": buildTable(layouts.uk, layouts.ru),
  "ru-uk": buildTable(layouts.ru, layouts.uk)
};

const sourceLayout = document.getElementById("sourceLayout");
const targetLayout = document.getElementById("targetLayout");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

function mapText(text, from, to) {
  if (from === to) return text;
  const key = from + "-" + to;
  const table = conversionTables[key];
  let result = "";
  for (const char of text) {
    result += table[char] || char;
  }
  return result;
}

function updateOutput() {
  outputText.value = mapText(inputText.value, sourceLayout.value, targetLayout.value);
}

async function copyOutput() {
  if (!outputText.value) return;
  try {
    await navigator.clipboard.writeText(outputText.value);
  } catch {
    alert("Не вдалося скопіювати текст. Використайте Ctrl+C.");
  }
}

async function pasteInput() {
  try {
    inputText.value = await navigator.clipboard.readText();
    updateOutput();
  } catch {
    alert("Немає доступу до буфера обміну. Використайте Ctrl+V.");
  }
}

inputText.addEventListener("input", updateOutput);
sourceLayout.addEventListener("change", updateOutput);
targetLayout.addEventListener("change", updateOutput);

document.getElementById("pasteInput").addEventListener("click", pasteInput);
document.getElementById("copyOutput").addEventListener("click", copyOutput);
