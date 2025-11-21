(function () {
  try {
    const ref = document.referrer || "";
    const insideIframe = (window.self !== window.top);

    const permitido =
      insideIframe ||
      ref.includes("hotmart.com") ||
      ref.includes("checkout.hotmart.com") ||
      ref.includes("app-vlc.hotmart.com");

    if (!permitido) {
      window.location.href = "../pages/acesso-negado.html";
    }
  } catch (e) {
    window.location.href = "../pages/acesso-negado.html";
  }
})();
