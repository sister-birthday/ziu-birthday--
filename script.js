const startGift = document.getElementById("startGift");
const tree = document.getElementById("tree");
const secondGift = document.getElementById("secondGift");
const sister = document.getElementById("sister");
const text = document.getElementById("text");

startGift.onclick = () => {
  startGift.style.display = "none";
  tree.style.display = "block";
  tree.play();
};

tree.onended = () => {
  secondGift.style.display = "block";
  setTimeout(() => {
    secondGift.style.display = "none"; // gift disappears
    sister.style.display = "block";    // show sister pic
    text.style.display = "block";      // show text
  }, 1000);
};
