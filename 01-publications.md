---
layout: default
title: Publications
permalink: /publications
---

# Publications

<div class="pub-filters" data-by="type" role="group" aria-label="Filter by type">
  <button type="button" data-filter="all" aria-pressed="true">All</button>
  <button type="button" data-filter="journal" aria-pressed="false">Journal</button>
  <button type="button" data-filter="conference" aria-pressed="false">Conference</button>
  <button type="button" data-filter="book" aria-pressed="false">Books / Chapters</button>
  <button type="button" data-filter="manuscript" aria-pressed="false">Manuscript</button>
</div>

<div class="pub-filters" data-by="theme" role="group" aria-label="Filter by topic">
  <button type="button" data-filter="all" aria-pressed="true">All topics</button>
</div>

{% capture in_press %}{% bibliography --template bibtemplate --style _bibliography/langcog.csl --query @*[year=in press] %}{% endcapture %}
{% if in_press contains "<li" %}
<section class="pub-year">
<h2>In Press</h2>
{{ in_press }}
</section>
{% endif %}

{% assign next_year = site.time | date: "%Y" | plus: 1 %}
{% for year in (2001..next_year) reversed %}
{% capture entries %}{% bibliography --template bibtemplate --style _bibliography/langcog.csl --query @*[year={{year}}] %}{% endcapture %}
{% if entries contains "<li" %}
<section class="pub-year">
<h2>{{year}}</h2>
{{ entries }}
</section>
{% endif %}
{% endfor %}

<script src="{{site.url}}{{site.baseurl}}/js/publications.js"></script>
