//Load default videos
function loadDefaultVideos() {
  const defaultSearch = "Full Stack Development";
  document.getElementById("search-text").value = defaultSearch;
  searchYTVideos();
}
window.addEventListener("DOMContentLoaded", loadDefaultVideos);

//API Key is now hidden in server function
async function searchYTVideos() {
  const searchText = document.getElementById("search-text").value;

  // Call Netlify function instead of Youtube API directly
  const functionURL = `/.netlify/functions/youtube-api?q=${encodeURIComponent(searchText)}&maxResults=20`;

  try {
    const res = await fetch(functionURL);
    const data = await res.json();
    displayVideos(data);
  } catch (error) {
    console.log(error);
  }
}

function displayVideos(data) {
  const videosList = document.getElementById("videos-list");
  videosList.innerHTML = "";

  data.items.forEach((video) => {
    const colDiv = document.createElement("div");
    colDiv.classList.add(
      "col-xl-4",
      "col-lg-6",
      "col-md-6",
      "col-sm-12",
      "text-center",
      "mb-2",
      "p-6",
    );

    const iframe = document.createElement("iframe");
    iframe.width = 400;
    iframe.height = 225;
    iframe.style.borderRadius = "8px";
    iframe.classList.add("w-100");

    const { videoId } = video.id;
    iframe.src = `https://www.youtube.com/embed/${videoId}`;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.setAttribute("allowfullscreen", "true");

    colDiv.append(iframe);
    videosList.append(colDiv);
  });
}

const badges = document.getElementsByClassName("badge");
Array.from(badges).forEach((badge) => {
  badge.addEventListener("click", () => {
    removeActiveSelection();
    badge.classList.add("text-bg-light");
    badge.classList.remove("text-bg-dark");
    document.getElementById("search-text").value = badge.innerText;
    searchYTVideos();
  });
});

function removeActiveSelection() {
  Array.from(badges).forEach((badge) => {
    badge.classList.remove("text-bg-light");
    badge.classList.add("text-bg-dark");
  });
}

/*
  # Fetch via promise handling
  fetch(API_URL)
    .then((res) => res.json())
    .then((data) => console.log(data))
    .catch((error) => console.log(error))
*/
