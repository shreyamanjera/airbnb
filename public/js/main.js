function useFallbackImage(image) {
  if (image.dataset.fallbackApplied) return;
  image.dataset.fallbackApplied = "true";
  image.src = "/images/stay-fallback.svg";
}

document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => useFallbackImage(image));
  if (image.complete && image.naturalWidth === 0) useFallbackImage(image);
});
