document.addEventListener("DOMContentLoaded", () => {
  const containers = document.querySelectorAll(".scroll-container");

  containers.forEach((container) => {
    // Check if the container itself is set up as a scrollable box
    const style = getComputedStyle(container);
    const isScrollableBox = ["auto", "scroll"].includes(style.overflowY);

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target); // Only animate once
          }
        });
      },
      {
        root: isScrollableBox ? container : null,
        threshold: 0.1 // Triggers when 10% of the item is visible
      }
    );

    // Observe every direct child inside this .scroll-container
    Array.from(container.children).forEach((child) => {
      observer.observe(child);
    });
  });
});
