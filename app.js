const alerts = document.querySelectorAll(".alerts li");

alerts.forEach((item, index) => {
  item.style.animationDelay = `${index * 120}ms`;
});

const bars = document.querySelectorAll(".bar");

bars.forEach((bar) => {
  const value = bar.style.getPropertyValue("--value");
  bar.setAttribute("title", `Conversão ${value}`);
});
