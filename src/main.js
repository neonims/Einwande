const select =
  document.getElementById("einwand-select");

select.addEventListener("change", function () {
  const selectedValue = this.value;
  const divs =
    document.querySelectorAll("div[id]");

  divs.forEach((div) => {
    if (div.id === selectedValue) {
      div.classList.remove("hidden");
      div.classList.add("flex");
    } else {
      div.classList.add("hidden");
        div.classList.remove("flex");
    }
  });
});
