import { weatherData as data } from "./data/weatherData";
import "./index.scss";
import { weatherItem } from "./types/weatherItem";
import pauseIcon from "./assets/icons/pause.svg";

const audio = new Audio();
audio.loop = true;

let playingMusicId: string;
let originalIcons: Map<string, string> = new Map();
const list = document.querySelector(".weather-list") as HTMLElement;

const volume = document.querySelector(".volume-controller") as HTMLInputElement;
volume.addEventListener("input", (e) => {
  const target = e.target as HTMLInputElement;
  audio.volume = +target.value / 100;
});

list.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  const closestTarget = target.closest("[data-item-id]") as HTMLElement;
  const targetId = closestTarget.dataset.itemId;
  if (!targetId) return;

  const item = data.find((i: weatherItem) => i.id === targetId);
  if (!item) return;

  const iconElement = closestTarget.querySelector(
    ".weather-item__icon",
  ) as HTMLImageElement;

  if (playingMusicId && playingMusicId !== item.id) {
    const prevElement = document.querySelector(
      `[data-item-id="${playingMusicId}"]`,
    ) as HTMLElement;
    if (prevElement) {
      const prevElementIcon = prevElement.querySelector(
        ".weather-item__icon",
      ) as HTMLImageElement;
      const prevItem = data.find((i: weatherItem) => i.id === playingMusicId);
      if (prevItem) {
        prevElementIcon.src = prevItem.icon;
      }
    }
  }

  if (playingMusicId !== item.id) {
    playingMusicId = item.id;
    audio.src = item.sound;
    audio.play();
    document.body.style.backgroundImage = `url(${item.background})`;
    if (!originalIcons.has(item.id)) {
      originalIcons.set(item.id, item.icon);
    }
    iconElement.src = item.icon;
    return;
  }

  if (audio.paused) {
    audio.play();
    iconElement.src = originalIcons.get(item.id) || item.icon;
  } else {
    audio.pause();
    iconElement.src = pauseIcon;
  }
});

function renderWeatherItem(item: weatherItem) {
  const listItem = document.createElement("li");
  const buttonWeatherItem = document.createElement("button");
  const weatherIcon = document.createElement("img");

  listItem.classList.add("weather-list__item");
  buttonWeatherItem.classList.add("button-weather-item");
  weatherIcon.classList.add("weather-item__icon");

  buttonWeatherItem.dataset.itemId = item.id;
  buttonWeatherItem.style.backgroundImage = `url(${item.background})`;
  weatherIcon.src = item.icon;

  buttonWeatherItem.append(weatherIcon);
  listItem.append(buttonWeatherItem);
  list.append(listItem);
}

data.forEach(renderWeatherItem);
