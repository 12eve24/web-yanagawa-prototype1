// JavaScript

console.log('Hello world!');

const scrollElement = document.querySelector("#scroll");

scrollElement.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
  e.preventDefault();
  scrollElement.scrollLeft += e.deltaY;
});