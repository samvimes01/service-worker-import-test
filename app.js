import { Gallery } from "./image-list.js";
import { ACTION_TYPES, CHANNEL_NAME, doStuff } from "./lib.js";

const registerServiceWorker = async () => {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("sw.js", {
        scope: "./",
        type: "module",
      });
      if (registration.installing) {
        console.log("Service worker installing");
      } else if (registration.waiting) {
        console.log("Service worker installed");
      } else if (registration.active) {
        console.log("Service worker active");
      }
    } catch (error) {
      console.error(`Registration failed with ${error}`);
    }
  }
};

const imgSection = document.querySelector("section");

const getImageBlob = async (url) => {
  const imageResponse = await fetch(url);
  if (!imageResponse.ok) {
    throw new Error(
      `Image didn't load successfully; error code: ${
        imageResponse.statusText || imageResponse.status
      }`
    );
  }
  return imageResponse.blob();
};

const createGalleryFigure = async (galleryImage) => {
  try {
    const imageBlob = await getImageBlob(galleryImage.url);
    const myImage = document.createElement("img");
    const myCaption = document.createElement("caption");
    const myFigure = document.createElement("figure");
    const myName = document.createElement("span");
    myName.textContent = `${galleryImage.name}: `;
    const myCredit = document.createElement("span");
    myCredit.innerHTML = `Taken by ${galleryImage.credit}`;
    myCaption.append(myName, myCredit);
    myImage.src = window.URL.createObjectURL(imageBlob);
    myImage.setAttribute("alt", galleryImage.alt);
    myFigure.append(myImage, myCaption);
    imgSection.append(myFigure);
  } catch (error) {
    console.error(error);
  }
};

registerServiceWorker();
Gallery.images.map(createGalleryFigure);

// worker and main thread communicate via BroadcastChannel
const channel = new BroadcastChannel(CHANNEL_NAME);

const resultElement = document.querySelector("#result");
const resultSwElement = document.querySelector("#resultSw");

channel.onmessage = (event) => {
  const { type, payload } = event.data;

  if (type === ACTION_TYPES.STUFF_DONE) {
    resultSwElement.textContent = payload;
  }
};

document.querySelector("#doStuff").addEventListener("click", () => {
  resultElement.textContent = doStuff()
;});
document.querySelector("#doStuffSw").addEventListener("click", () => {
  channel.postMessage({ type: ACTION_TYPES.DO_STUFF });
});
