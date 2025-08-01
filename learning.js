// learning.js

document.addEventListener("DOMContentLoaded", () => {
  const resources = [
    {
      title: "Cyber Hygiene Tips",
      desc: "Learn daily digital safety habits to keep yourself protected online.",
      link: "https://www.cisa.gov/cyber-hygiene",
      linkText: "Read More"
    },
    {
      title: "Protecting Social Media",
      desc: "Guide to lock down your Facebook, Instagram, and other platforms.",
      link: "https://www.facebook.com/help/hacked",
      linkText: "Facebook Help"
    },
    {
      title: "Safe Browsing 101",
      desc: "Use secure browsers, avoid shady websites, and stay alert while surfing.",
      link: "https://www.cyber.gov.au/acsc/view-all-content/publications/stay-smart-online",
      linkText: "Stay Smart"
    },
    {
      title: "Cyber Tools & Kits",
      desc: "Explore tools like VirusTotal, Hybrid Analysis, and our own Sizen Toolkit.",
      link: "https://www.virustotal.com",
      linkText: "Try Tools"
    },
    {
      title: "Download: Cyber Safety Manual",
      desc: "A complete PDF guide covering phishing, malware, and account safety.",
      link: "docs/cyber_safety_manual.pdf",
      linkText: "📄 Download PDF"
    },
    {
      title: "🎥 Watch: Cyber Awareness Playlist",
      desc: "Handpicked YouTube videos to boost your cyber IQ.",
      link: "https://www.youtube.com/playlist?list=PLrNF-MtnddY2YWzWSBlpFh8dbKHTtVjlo",
      linkText: "Watch Now"
    }
  ];

  const grid = document.querySelector(".grid");
  const searchInput = document.createElement("input");
  searchInput.type = "search";
  searchInput.placeholder = "Search topics...";
  searchInput.style = `
    width: 100%;
    max-width: 400px;
    margin: 0 auto 25px auto;
    display: block;
    padding: 10px 14px;
    font-size: 1rem;
    border-radius: 8px;
    border: 1.5px solid #00bcd4;
    background: #1f1f1f;
    color: #eee;
  `;
  grid.parentNode.insertBefore(searchInput, grid);

  // Render cards function
  function renderCards(items) {
    grid.innerHTML = "";
    items.forEach((item, i) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.style.animation = `fadeInUp 0.4s ease forwards`;
      card.style.animationDelay = `${i * 0.1}s`;

      card.innerHTML = `
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <a href="${item.link}" target="_blank">${item.linkText}</a>
      `;

      grid.appendChild(card);
    });
  }

  // Initial render
  renderCards(resources);

  // Search filter
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = resources.filter(r => 
      r.title.toLowerCase().includes(query) || 
      r.desc.toLowerCase().includes(query)
    );
    renderCards(filtered);
  });
});
