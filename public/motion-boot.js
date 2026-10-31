try {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('motion')
  }
} catch (error) {
  /* motion stays off if the check cannot run */
}
