/* ==========================================================================
   LNMU Portal Cross-Browser & Mobile-Safe Security (security.js)
   ========================================================================== */
(function () {
    "use strict";

    // 1. ANTI-COPY & PRINT PROTECTION CSS (Safe for all Mobile & Desktop Browsers)
    function injectSecurityStyles() {
        if (document.getElementById("lnmu-sec-style")) return;
        const secStyle = document.createElement("style");
        secStyle.id = "lnmu-sec-style";
        secStyle.textContent = `
            body, .wrapper, .main-card, .uni-top-header, #routine-image {
                -webkit-user-select: none;
                -moz-user-select: none;
                -ms-user-select: none;
                user-select: none;
                -webkit-touch-callout: none;
            }
            select, option, input, textarea, button {
                -webkit-user-select: auto;
                -moz-user-select: auto;
                -ms-user-select: auto;
                user-select: auto;
            }
            @media print {
                body { display: none !important; }
            }
        `;
        (document.head || document.documentElement).appendChild(secStyle);
    }

    if (document.head) {
        injectSecurityStyles();
    } else {
        document.addEventListener("DOMContentLoaded", injectSecurityStyles);
    }

    // 2. UNAUTHORIZED CLONE / IFRAME LOCK SCREEN
    function showSecurityOverlay(reason) {
        function renderOverlay() {
            if (document.getElementById("ext-security-lock")) return;
            const lockScreen = document.createElement("div");
            lockScreen.id = "ext-security-lock";
            lockScreen.style.cssText = [
                "position:fixed", "inset:0", "z-index:9999999",
                "background:linear-gradient(135deg,#450a0a,#7f1d1d)",
                "color:#fff", "display:flex", "align-items:center",
                "justify-content:center", "text-align:center", "padding:24px",
                "font-family:sans-serif"
            ].join(";");
            lockScreen.innerHTML = `
                <div style="max-width:420px;background:rgba(255,255,255,0.1);border:1.5px solid rgba(255,255,255,0.25);border-radius:20px;padding:24px;">
                    <div style="font-size:38px;margin-bottom:10px;">🛡️</div>
                    <h2 style="margin:0 0 8px 0;font-size:18px;">Access Restricted</h2>
                    <p style="margin:0;font-size:13px;color:#fecaca;line-height:1.5;">${reason}</p>
                </div>
            `;
            document.documentElement.appendChild(lockScreen);
            if (document.body) document.body.style.display = "none";
        }

        if (document.body) {
            renderOverlay();
        } else {
            document.addEventListener("DOMContentLoaded", renderOverlay);
        }
    }

    // 3. ANTI-CLICKJACKING (Blocks other websites from embedding your page in iframe)
    try {
        if (window.top !== window.self) {
            window.top.location = window.self.location;
        }
    } catch (e) {
        showSecurityOverlay("Iframe embedding is not allowed for this portal.");
        return;
    }

    // 4. DOMAIN LOCK (Works on GitHub Pages, Localhost & Offline File, blocks stolen clones)
    const host = (window.location.hostname || "").toLowerCase();
    const protocol = window.location.protocol;
    const isLocalOrApp =
        protocol === "file:" ||
        protocol === "content:" ||
        host === "" ||
        host === "localhost" ||
        host === "127.0.0.1";
    const isAuthorizedDomain = host.includes("futurewithshivambr34");

    if (!isLocalOrApp && !isAuthorizedDomain) {
        showSecurityOverlay("Unauthorized Domain! Please visit the official portal by FutureWithShivamBR34.");
        return;
    }

    // 5. RIGHT-CLICK, COPY, CUT & DRAG-DROP PROTECTION (Without blocking form inputs)
    ["contextmenu", "copy", "cut", "dragstart", "drop"].forEach(function (evt) {
        document.addEventListener(evt, function (e) {
            const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
            if (tag === "input" || tag === "textarea" || tag === "select") return;
            e.preventDefault();
            return false;
        }, { capture: true });
    });

    // 6. DESKTOP KEYBOARD SHORTCUT PROTECTION (F12, Ctrl+U, Ctrl+S, Ctrl+P, Ctrl+Shift+I/J/C)
    document.addEventListener("keydown", function (e) {
        const key = (e.key || "").toLowerCase();
        const ctrlOrCmd = e.ctrlKey || e.metaKey;

        if (
            e.keyCode === 123 || key === "f12" ||
            (ctrlOrCmd && e.shiftKey && ["i", "j", "c", "k"].includes(key)) ||
            (ctrlOrCmd && ["u", "s", "p", "a", "c"].includes(key))
        ) {
            e.preventDefault();
            return false;
        }
    }, { capture: true });
})();
