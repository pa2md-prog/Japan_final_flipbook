const totalPages = 21;
const flipbookElement = document.getElementById("flipbook");

// Initialize PageFlip
const pageFlip = new St.PageFlip(flipbookElement, {
  width: 500,  // single page width
  height: 700, // single page height
  size: "stretch",
  minWidth: 315,
  maxWidth: 2000,
  minHeight: 400,
  maxHeight: 2500,
  maxShadowOpacity: 0.5,
  showCover: true,   // first page is shown as cover
  useMouseEvents: true,
});

// Load pages dynamically
const pages = [];
for (let i = 1; i <= totalPages; i++) {
  pages.push(`assets/pages/page-${String(i).padStart(3,'0')}.jpg`);
}

pageFlip.loadFromImages(pages);

// Optional: navigation by tapping left/right sides
flipbookElement.addEventListener("click", (e) => {
  const rect = flipbookElement.getBoundingClientRect();
  const x = e.clientX - rect.left;
  if (x < rect.width / 2) {
    pageFlip.flipPrev();
  } else {
    pageFlip.flipNext();
  }
});

// Swipe navigation (already supported by PageFlip but just in case)
flipbookElement.addEventListener("touchstart", (e) => {
  this.touchStartX = e.changedTouches[0].screenX;
});

flipbookElement.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - this.touchStartX;
  if (diff < -50) pageFlip.flipNext();
  if (diff > 50) pageFlip.flipPrev();
});

