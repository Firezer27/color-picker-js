const colorPicker = document.querySelector('input[type="color"]');
const hexColorValue = document.querySelector(".hex-color");
const rgbColorValue = document.querySelector(".rgb-color");

colorPicker.addEventListener("input", function (e) {
  document.body.style.backgroundColor = e.target.value;
  hexColorValue.textContent = "Hex Color Value: " + e.target.value;
  //   rgbColorValue.textContent = "rgb Color Value: " + JSON.stringify(rexToRgb(e.target.value));

  rgbColorValue.textContent = rexToRgb(e.target.value);
});

function rexToRgb(hex) {
  hex = hex.replace(/^#/, "");

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  //   return { r, g, b };
  return `rgb(${r}, ${g}, ${b})`;
}

// console.log(rexToRgb("#1a73e8"));
