(function () {
    function text() {
        var t = '';
        try { var v = localStorage.getItem('rohan_print_footer'); if (v !== null) t = v; else t = (window.APP_CONFIG && APP_CONFIG.PRINT_FOOTER_TEXT) || ''; } catch (e) { t = (window.APP_CONFIG && APP_CONFIG.PRINT_FOOTER_TEXT) || ''; }
        return String(t).replace(/["\\\n\r]/g, ' ');
    }
    function apply() {
        var st = document.getElementById('ubg-print-footer');
        if (!st) { st = document.createElement('style'); st.id = 'ubg-print-footer'; document.head.appendChild(st); }
        var el = document.getElementById('ubg-print-footer-el');
        if (!el && document.body) { el = document.createElement('div'); el.id = 'ubg-print-footer-el'; document.body.appendChild(el); }
        if (el) el.textContent = text();
        st.textContent = '#ubg-print-footer-el{display:none}@media print { #ubg-print-footer-el{display:block;position:fixed;left:0;right:0;bottom:0;text-align:left;padding:0 8mm 1mm;font-size:8.5px;font-weight:bold;color:#333;background:#fff;z-index:99999} @page { @bottom-left { content: ""; } @bottom-right { content: "Page " counter(page); font-size: 8.5px; font-weight: bold; color: #333333; } } }';
    }
    apply();
    document.addEventListener('DOMContentLoaded', apply);
    window.addEventListener('beforeprint', apply);
    window.__ubgPrintFooterApply = apply;
})();
