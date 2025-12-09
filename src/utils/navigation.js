export const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (!element) return;
  
  // Get offset from data (section) attribute or use default
  const customOffset = element.dataset.scrollOffset;
  const offset = customOffset ? parseInt(customOffset) : 100;
  
  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
  const offsetPosition = Math.max(elementPosition + offset, 0);
  
  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
};