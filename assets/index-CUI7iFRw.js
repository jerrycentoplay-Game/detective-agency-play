// an older build of the playtest: the page asking for it came from a browser's cache. Load the newest page instead.
(function () {
  if (sessionStorage.getItem("detective.stub")) return;
  sessionStorage.setItem("detective.stub", "1");
  location.replace(location.pathname + "?v=" + Date.now());
})();
