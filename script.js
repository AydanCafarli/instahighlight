const sampleHTML = `<a href="https://instagram.com/cristiano">Cristiano Ronaldo</a>
<a href="https://google.com">Google</a>
<a href="https://instagram.com/kyliejenner">Kylie Jenner</a>
<a href="https://youtube.com">YouTube</a>
<a href="https://instagram.com/leomessi">Leo Messi</a>
<a href="https://twitter.com/elonmusk">Elon Musk</a>
<a href="https://instagram.com/therock">The Rock</a>`;

document.getElementById("input").addEventListener("input", function () {
  document.getElementById("charCount").textContent = this.value.length + " simvol";
});

function loadSample() {
  document.getElementById("input").value = sampleHTML;
  document.getElementById("charCount").textContent = sampleHTML.length + " simvol";
}

function highlight() {
  const input = document.getElementById("input").value;
  if (!input.trim()) {
    alert("Zəhmət olmasa HTML daxil edin ♡");
    return;
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(input, "text/html");
  const foundLinks = [];

  doc.querySelectorAll("a").forEach(link => {
    const href = link.getAttribute("href") || "";
    if (href.includes("instagram.com")) {
      link.classList.add("instagram-link");
      foundLinks.push(href);
    }
  });

  document.getElementById("preview").innerHTML = doc.body.innerHTML;

  const count = foundLinks.length;
  document.getElementById("linkCount").textContent = count;
  const total = doc.querySelectorAll("a").length || 1;
  const ratio = Math.min(count / total, 1);
  document.getElementById("ringCircle").style.strokeDashoffset = 213 - ratio * 213;

  document.getElementById("foundInfo").textContent =
    count > 0
      ? `🎀 ${count} Instagram, ${total - count} digər link`
      : "🌸 Instagram linki tapılmadı";

  document.getElementById("copyBtn").disabled = count === 0;

  const section = document.getElementById("linksSection");
  const list = document.getElementById("linksList");
  list.innerHTML = "";

  if (foundLinks.length > 0) {
    section.style.display = "block";
    foundLinks.forEach(url => {
      const div = document.createElement("div");
      div.className = "link-item";
      div.textContent = url;
      list.appendChild(div);
    });
  } else {
    section.style.display = "none";
  }
}

function copyHtml() {
  const html = document.getElementById("preview").innerHTML;
  navigator.clipboard.writeText(html).then(() => {
    const btn = document.getElementById("copyBtn");
    btn.textContent = "Kopyalandı 🎀";
    setTimeout(() => btn.textContent = "Kopyala", 2000);
  });
}