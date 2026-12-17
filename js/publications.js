// Publications page: show an entry's abstract or BibTeX, and filter entries by type and topic.
function toggle(id) {
  var element = document.getElementById(id);
  element.style.display = element.style.display == 'block' ? 'none' : 'block';
}

(function () {
  var items = Array.from(document.querySelectorAll('.pub-year .bibliography > li'));
  var chosen = { type: 'all', theme: 'all' };

  function value(item, by) {
    var tag = item.querySelector('.pub-tag[data-' + by + ']');
    return tag && tag.dataset[by];
  }

  function matches(item, by, filter) { return filter == 'all' || value(item, by) == filter; }

  function update() {
    items.forEach(function (item) {
      item.hidden = !(matches(item, 'type', chosen.type) && matches(item, 'theme', chosen.theme));
    });
    document.querySelectorAll('.pub-year').forEach(function (year) {
      year.hidden = !year.querySelector('.bibliography > li:not([hidden])');
    });
    // Each button counts what it would show, given the choice in the other row.
    document.querySelectorAll('.pub-filters button').forEach(function (button) {
      var by = button.parentNode.dataset.by, other = by == 'type' ? 'theme' : 'type';
      var count = items.filter(function (item) {
        return matches(item, by, button.dataset.filter) && matches(item, other, chosen[other]);
      }).length;
      button.textContent = button.dataset.label + ' (' + count + ')';
      button.setAttribute('aria-pressed', button.dataset.filter == chosen[by]);
    });
  }

  // The topic buttons come from the topics in use.
  var topics = document.querySelector('.pub-filters[data-by="theme"]');
  new Set(items.map(function (item) { return value(item, 'theme'); }).filter(Boolean).sort()).forEach(function (theme) {
    var button = document.createElement('button');
    button.type = 'button';
    button.dataset.filter = theme;
    button.textContent = theme;
    topics.appendChild(button);
  });

  document.querySelectorAll('.pub-filters button').forEach(function (button) {
    button.dataset.label = button.textContent;
    button.addEventListener('click', function () {
      chosen[button.parentNode.dataset.by] = button.dataset.filter;
      update();
    });
  });
  update();
})();
