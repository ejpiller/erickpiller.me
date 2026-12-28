// Opens links marked data-embed in an on-page viewer.
// Without JavaScript, or on small screens, they open as ordinary links.
(function () {
  var links = document.querySelectorAll("a[data-embed]");
  if (!links.length || !window.HTMLDialogElement) return;

  var dialog = document.createElement("dialog");
  dialog.className = "viewer";
  dialog.setAttribute("aria-labelledby", "viewer-title");
  dialog.innerHTML =
    '<div class="viewer-bar"><p id="viewer-title"></p>' +
    '<a target="_blank" rel="noopener">Open in new tab</a>' +
    '<button type="button">Close</button></div>' +
    '<iframe allow="autoplay; fullscreen; encrypted-media; picture-in-picture; clipboard-write" ' +
    'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
  document.body.appendChild(dialog);

  var title = dialog.querySelector("p");
  var direct = dialog.querySelector("a");
  var frame = dialog.querySelector("iframe");

  dialog.querySelector("button").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { frame.src = "about:blank"; }); // stops audio

  links.forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || window.innerWidth < 768) return;
      e.preventDefault();
      title.textContent = frame.title = link.dataset.title;
      direct.href = link.href;
      dialog.style.setProperty("--ratio", link.dataset.ratio || 1.6);
      frame.src = link.dataset.embed;
      dialog.showModal();
    });
  });
})();

// Remove Line Breaks demo on the home page.
(function () {
  var button = document.querySelector("[data-join]");
  if (!button) return;
  var text = document.getElementById(button.getAttribute("aria-controls"));
  button.hidden = false;
  button.addEventListener("click", function () {
    var joined = text.classList.toggle("joined");
    button.textContent = joined ? "Put them back" : "Remove line breaks";
  });
})();

// Contact form. Sends to Google Forms without the visitor’s Google cookies:
// for signed-in visitors, Google can redirect a normal submission to a blank form.
(function () {
  var form = document.querySelector("form.letter");
  if (!form || !window.fetch) return;
  var button = form.querySelector("button");
  var label = button.querySelector("span");
  var status = form.querySelector(".status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (button.disabled) return;
    var data = new URLSearchParams(new FormData(form));
    button.disabled = true;
    label.textContent = "Sending…";
    status.textContent = "";

    fetch(form.action, { method: "POST", mode: "no-cors", credentials: "omit", body: data })
      .then(function () {
        form.reset();
        form.classList.add("sent");
        status.textContent = "Thanks for your message. I’ll reply by email.";
        status.focus();
      })
      .catch(function () {
        // Offline or blocked: keep the text and offer a filled-in Google Form.
        var link = document.createElement("a");
        link.href = form.action.replace("formResponse", "viewform") + "?usp=pp_url&" + data;
        link.textContent = "Send it through Google Forms";
        status.textContent = "Your message didn’t go through. Check your connection and try again, or use the other route: ";
        status.appendChild(link);
        button.disabled = false;
        label.textContent = "Send message";
      });
  });
})();
