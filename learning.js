// Collapsible behavior
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(btn => {
  btn.addEventListener("click", function () {
    this.classList.toggle("active");
    const content = this.nextElementSibling;

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      content.style.paddingTop = "0";
      content.style.paddingBottom = "0";
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      content.style.paddingTop = "12px";
      content.style.paddingBottom = "12px";
    }
  });
});

// Learning resource cards
const resources = [
  {
    title: "🔒 National Cyber Security Centre",
    description: "বাংলাদেশ সরকারের মূল সাইবার নিরাপত্তা সংস্থা।",
    url: "https://www.ncc.gov.bd"
  },
  {
    title: "📣 Cyber Crime Reporting",
    description: "সাইবার অপরাধের অভিযোগ জানাতে অফিসিয়াল পোর্টাল।",
    url: "https://www.cybercrime.gov.bd"
  },
  {
    title: "🧠 Stay Safe Online",
    description: "ইউকে ভিত্তিক ডিজিটাল নিরাপত্তা শেখার প্ল্যাটফর্ম।",
    url: "https://staysafeonline.org"
  },
  {
    title: "🔍 Have I Been Pwned",
    description: "তোমার ইমেইল বা ডেটা হ্যাক হয়েছে কিনা চেক করো।",
    url: "https://haveibeenpwned.com"
  },
  {
    title: "🛡️ VirusTotal",
    description: "ফাইল বা লিংক স্ক্যান করে ভাইরাস চেক করো।",
    url: "https://www.virustotal.com"
  },
  {
    title: "💡 Tech for Teens",
    description: "শিক্ষার্থীদের জন্য সহজ ভাষায় সাইবার শিক্ষা।",
    url: "https://cyberteens.org"
  }
];

const grid = document.querySelector(".grid");

resources.forEach(item => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    <a href="${item.url}" target="_blank">Visit</a>
  `;

  grid.appendChild(card);
});
