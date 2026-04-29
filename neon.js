// Random glitch effect
setInterval(() => {
  document.body.style.filter =
    Math.random() > 0.8 ? "hue-rotate(90deg)" : "none";
}, 200);