/* Ames Auto Rentals campaign portfolio: small shared scripts */
(function () {
  'use strict';

  /* Mobile navigation toggle */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* Scale fixed-size display ads down to fit narrow screens */
  var fits = document.querySelectorAll('.ad-fit');
  function fitAds() {
    fits.forEach(function (box) {
      var ad = box.firstElementChild;
      if (!ad) return;
      ad.style.transform = 'none';
      var w = ad.offsetWidth, h = ad.offsetHeight;
      var scale = Math.min(1, box.parentElement.clientWidth / w);
      box.classList.add('is-scaled');
      ad.style.transformOrigin = 'top left';
      ad.style.transform = 'scale(' + scale + ')';
      box.style.width = Math.round(w * scale) + 'px';
      box.style.height = Math.round(h * scale) + 'px';
    });
  }
  if (fits.length) {
    fitAds();
    window.addEventListener('resize', fitAds);
    window.addEventListener('load', fitAds);
  }

  /* Email sign-up form (demonstration only: nothing is sent) */
  var signup = document.getElementById('signup');
  if (signup) {
    var msg = document.getElementById('formmsg');
    var email = document.getElementById('email');
    signup.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = email.value.trim();
      msg.className = 'msg';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        msg.textContent = 'Enter a valid email address, like you@example.com.';
        msg.className = 'msg err';
        email.focus();
        return;
      }
      var name = document.getElementById('fname').value.trim();
      msg.textContent = 'Almost there' + (name ? ', ' + name : '') + '. This is a demonstration, so no email was sent. On the live form we would email a confirmation link to ' + v + ', and the 15% off code would arrive after the click.';
      msg.className = 'msg ok';
      signup.reset();
    });
  }

  /* Landing page request form (demonstration only: nothing is sent) */
  var form = document.getElementById('request-form');
  if (form) {
    var status = document.getElementById('form-msg');
    var date = form.querySelector('input[type="date"]');
    if (date) {
      var t = new Date();
      var mm = String(t.getMonth() + 1).padStart(2, '0');
      var dd = String(t.getDate()).padStart(2, '0');
      date.min = t.getFullYear() + '-' + mm + '-' + dd;
    }
    /* Carry the ad or email source from the link into a hidden field */
    var params = new URLSearchParams(window.location.search);
    var src = form.querySelector('input[name="source"]');
    if (src) {
      var parts = [params.get('utm_source'), params.get('utm_medium'), params.get('utm_content')].filter(Boolean);
      src.value = parts.join(' / ');
    }
    var promo = form.querySelector('input[name="promo"]');
    if (promo && params.get('promo')) promo.value = params.get('promo');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.classList.add('show');
      status.focus();
    });
  }
})();
