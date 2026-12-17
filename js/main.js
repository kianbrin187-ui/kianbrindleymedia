// Put your email between the quotes, e.g. "hello@example.com"
const EMAIL = "kianbrindleymedia@hotmail.com";
const f = document.getElementById("f");
if (f) f.addEventListener("submit", e => {
  e.preventDefault();
  const st = document.getElementById("st");
  if (!EMAIL) { st.textContent = "Email isn't set up yet. Please message me on Instagram instead."; return; }
  const v = id => document.getElementById(id).value;
  location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Shoot enquiry from " + v("n")) +
    "&body=" + encodeURIComponent(v("m") + "\n\nReply to: " + v("e"));
  st.textContent = "Opening your email app…";
});
