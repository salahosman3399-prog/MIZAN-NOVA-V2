
const ROOM_NAMES = {
  simulator: "ACCOUNTING SIMULATOR",
  knowledge: "KNOWLEDGE CENTER",
  saved: "SAVED PROBLEMS",
  guide: "APPLICATION GUIDE",
  rex: "COMING SOON"
};

export function initializeRouter() {
  const homeScreen = document.getElementById("home-screen");
  const roomScreen = document.getElementById("room-screen");
  const roomContent = document.getElementById("room-content");
  const homeButton = document.getElementById("home-button");

  if (!homeScreen || !roomScreen || !roomContent || !homeButton) {
    throw new Error("Required screen elements not found.");
  }

  document.querySelectorAll("[data-room]").forEach(button => {
    button.addEventListener("click", () => {
      openRoom(button.dataset.room);
    });
  });

  homeButton.addEventListener("click", showHome);
}

function openRoom(roomId) {
  if (!Object.prototype.hasOwnProperty.call(ROOM_NAMES, roomId)) {
    return;
  }

  const homeScreen = document.getElementById("home-screen");
  const roomScreen = document.getElementById("room-screen");
  const roomContent = document.getElementById("room-content");

  homeScreen.hidden = true;
  roomScreen.hidden = false;

  roomContent.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = ROOM_NAMES[roomId];

  const message = document.createElement("p");

  if (roomId === "rex") {
    message.textContent = "قريباً";
  } else {
    message.textContent = "هذه الغرفة قيد التجهيز.";
  }

  roomContent.append(heading, message);

  if (roomId === "rex") {
    const rex = document.createElement("p");
    rex.textContent = "REX";
    rex.style.color = "#e04444";
    rex.style.fontWeight = "bold";
    rex.style.marginTop = "25px";
    roomContent.appendChild(rex);
  }

  window.scrollTo(0, 0);
}

function showHome() {
  document.getElementById("room-screen").hidden = true;
  document.getElementById("home-screen").hidden = false;

  window.scrollTo(0, 0);
}
