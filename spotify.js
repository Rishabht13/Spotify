console.log("hello");
let currentsong = new audio()           ;
async function getsongs() {
  let a = await fetch("http://127.0.0.1:3000/Spotify/songs/");
  let response = await a.text();
  console.log(response);
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");
  let songs = [];
  for (let i = 0; i < as.length; i++) {
    let element = as[i];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split("/songs/")[1]);
    }
  }
  return songs;
}
const playmusic = (song) => {
  currentsong.src = "http://127.0.0.1:3000/Spotify/songs/" + song;
  audio.play();
}
async function main() {
  let songs = await getsongs();
  console.log(songs);
  const songList = document.querySelector(".list ul");

  songs.forEach((song) => {
    const li = document.createElement("li");
    const img = document.createElement("img");
    img.src = "play.svg";
    img.alt = "Play";

    li.appendChild(document.createTextNode(" " + song.replaceAll("%20", " ")));
    li.appendChild(img);
    songList.appendChild(li);
  });

  Array.from(document.querySelector(".list li").children).forEach((e) => {
    e.addEventListener("click", (element) => {
      console.log(e.querySelector(".slist li").firstElementChild.innerHTML);
      playmusic(e.querySelector(".slist li").firstElementChild.innerHTML.trim());
    });
  });
}
main();
