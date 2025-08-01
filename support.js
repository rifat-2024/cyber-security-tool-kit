const submitBtn = document.getElementById("submitBtn");
const userQuery = document.getElementById("userQuery");
const confirmation = document.getElementById("confirmation");

submitBtn.addEventListener("click", () => {
  const message = userQuery.value.trim();

  if (message.length < 10) {
    alert("Please describe your issue in detail.");
    return;
  }

  console.log("Support request submitted:", message);
  userQuery.value = "";
  confirmation.classList.remove("hidden");
});
