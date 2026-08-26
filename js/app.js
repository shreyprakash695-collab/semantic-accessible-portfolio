/**
 * Project Filtering and General Interactivity
 * Built with accessibility and screen-reader awareness in mind.
 */

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const liveAnnouncer = document.getElementById('filter-announcer');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedFilter = button.getAttribute('data-filter');

      // Update aria-pressed state across all filter buttons
      filterButtons.forEach(btn => {
        btn.setAttribute('aria-pressed', btn === button ? 'true' : 'false');
      });

      let visibleCount = 0;

      // Filter project cards
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || category === selectedFilter;

        if (shouldShow) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Update screen reader live region announcement
      if (liveAnnouncer) {
        const categoryLabel = button.textContent.trim();
        liveAnnouncer.textContent = `Showing ${visibleCount} projects for filter: ${categoryLabel}.`;
      }
    });
  });
});
