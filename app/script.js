const keyElements = new Map();
const leftArm = document.getElementById("arm-left");
const rightArm = document.getElementById("arm-right");
const mouse = document.getElementById("mouse");

for (const key of document.querySelectorAll(".key")) {
  const code = key.dataset.code;
  if (code) {
    keyElements.set(code, key);
  }
}

const pressKey = (code, pressed) => {
  const key = keyElements.get(code);
  if (key) {
    key.classList.toggle("active", pressed);
  }
};

const setArm = (side, pressed) => {
  if (side === "left") {
    leftArm.classList.toggle("active", pressed);
  } else {
    rightArm.classList.toggle("active", pressed);
  }
};

window.addEventListener("keydown", (event) => {
  pressKey(event.code, true);
  if (["KeyA", "KeyS", "KeyD", "KeyF"].includes(event.code)) {
    setArm("left", true);
  }
  if (["KeyJ", "KeyK", "KeyL", "KeyM"].includes(event.code)) {
    setArm("right", true);
  }
  if (event.code === "Space") {
    setArm("left", true);
    setArm("right", true);
  }
});

window.addEventListener("keyup", (event) => {
  pressKey(event.code, false);
  if (["KeyA", "KeyS", "KeyD", "KeyF"].includes(event.code)) {
    setArm("left", false);
  }
  if (["KeyJ", "KeyK", "KeyL", "KeyM"].includes(event.code)) {
    setArm("right", false);
  }
  if (event.code === "Space") {
    setArm("left", false);
    setArm("right", false);
  }
});

window.addEventListener("mousedown", () => {
  mouse.classList.add("active");
});

window.addEventListener("mouseup", () => {
  mouse.classList.remove("active");
});

window.addEventListener("blur", () => {
  for (const key of keyElements.values()) {
    key.classList.remove("active");
  }
  leftArm.classList.remove("active");
  rightArm.classList.remove("active");
  mouse.classList.remove("active");
});
