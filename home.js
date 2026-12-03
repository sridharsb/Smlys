document.addEventListener('DOMContentLoaded', () => {
  const host = document.getElementById('upcoming-programs');
  if (!host || !window.SMYLS_getUpcomingPrograms) return;

  const upcoming = window.SMYLS_getUpcomingPrograms(3);
  if (!upcoming.length) {
    host.innerHTML =
      '<p class="has-text-centered">New programs will be announced soon. WhatsApp us to enquire.</p>';
    return;
  }

  host.innerHTML = upcoming
    .map((p) => {
      const wa = window.SMYLS_whatsappForProgram(p.name + ' (' + p.dates + ')');
      return (
        '<div class="upcoming-item">' +
        '<div class="card upcoming-card">' +
        '<div class="card-image"><figure class="image"><img src="' +
        p.image +
        '" alt="' +
        p.name +
        '" loading="lazy" onerror="this.src=\'./chardham.jpg\'"></figure></div>' +
        '<div class="card-content">' +
        '<p class="title is-5">' +
        p.name +
        '</p>' +
        '<p class="upcoming-dates">' +
        p.dates +
        '</p>' +
        '<p class="upcoming-places">' +
        p.places +
        '</p>' +
        '<p class="upcoming-includes">' +
        p.includes +
        '</p>' +
        '<div class="upcoming-actions">' +
        '<a class="button is-small is-warning" href="' +
        p.href +
        '" target="_blank" rel="noopener">Itinerary</a>' +
        '<a class="button is-small upcoming-wa" href="' +
        wa +
        '" target="_blank" rel="noopener">WhatsApp</a>' +
        '</div></div></div></div>'
      );
    })
    .join('');
});
