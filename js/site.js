// Tasvika Journeys: home page behaviour.
(function () {
  var form = document.getElementById('enquiry');
  var tripSelect = document.getElementById('trip');
  var thanks = document.getElementById('thanks');

  // "Enquire about this package" picks that package in the form.
  document.querySelectorAll('[data-package]').forEach(function (link) {
    link.addEventListener('click', function () {
      tripSelect.value = link.getAttribute('data-package');
    });
  });

  function showThanks() {
    document.getElementById('thanks-trip').textContent = tripSelect.value;
    form.hidden = true;
    thanks.hidden = false;
  }

  // Until the form's action points at a form service, enquiries are not sent anywhere.
  form.addEventListener('submit', function (e) {
    var action = form.getAttribute('action');
    if (!action || action === '#') { e.preventDefault(); showThanks(); return; }
    e.preventDefault();
    fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); showThanks(); form.reset(); })
      .catch(function () { alert('Sorry, your enquiry could not be sent. Please email us instead.'); });
  });

  document.getElementById('again').addEventListener('click', function () {
    thanks.hidden = true;
    form.hidden = false;
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
