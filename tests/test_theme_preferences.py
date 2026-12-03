import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SERVER = (ROOT / "gestione_cc" / "server.py").read_text(encoding="utf-8")
WWW = ROOT / "gestione_cc" / "www"


class ThemePreferenceTest(unittest.TestCase):
    def test_theme_endpoint_is_available_to_readonly_mobile_sessions(self):
        self.assertIn('"/api/status", "/api/mobile/state", "/api/mobile/theme"', SERVER)
        self.assertIn('"/api/mobile/login", "/api/mobile/logout", "/api/mobile/theme"', SERVER)
        self.assertIn('urlparse(self.path).path not in ("/api/mobile/logout", "/api/mobile/theme")', SERVER)

    def test_theme_write_is_csrf_protected_and_strictly_validated(self):
        self.assertIn('if path in ("/api/ui/theme", "/api/mobile/theme"):', SERVER)
        self.assertIn('item.get("role") != "readonly"', SERVER)
        self.assertIn('item = self.require_auth(csrf=True)', SERVER)
        self.assertIn('theme not in ("light", "dark")', SERVER)
        self.assertIn('integration_set_setting("ui_theme", theme)', SERVER)
        self.assertIn('integration_setting("ui_theme", "light")', SERVER)

    def test_both_interfaces_load_shared_theme_assets_and_control(self):
        desktop = (WWW / "index.html").read_text(encoding="utf-8")
        mobile = (WWW / "mobile.html").read_text(encoding="utf-8")
        app = (WWW / "app.js").read_text(encoding="utf-8")
        app_version = app.split("const APP_VERSION = '", 1)[1].split("'", 1)[0]
        for html in (desktop, mobile):
            self.assertIn('id="themeToggle"', html)
            self.assertIn(f'theme.css?v={app_version}', html)
            self.assertIn(f'theme.js?v={app_version}', html)

    def test_theme_layer_keeps_light_as_default_and_defines_dark_palette(self):
        css = (WWW / "theme.css").read_text(encoding="utf-8")
        self.assertIn('html[data-theme="dark"]', css)
        self.assertIn('background:#111b1a', css)
        self.assertIn('@media print', css)

    def test_dark_theme_covers_desktop_and_mobile_surfaces(self):
        desktop_css = (WWW / "theme.css").read_text(encoding="utf-8")
        mobile_css = (WWW / "mobile.css").read_text(encoding="utf-8")
        self.assertIn(".account-summary-card", desktop_css)
        self.assertIn(".account-modal-fields", desktop_css)
        self.assertIn(".mobile-app .bottom-nav", mobile_css)
        self.assertIn(".mobile-app .period-tabs", mobile_css)

    def test_liquid_account_currency_drives_new_manual_movements(self):
        app = (WWW / "app.js").read_text(encoding="utf-8")
        html = (WWW / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("data-account-currency", app)
        self.assertIn("account-currency-static", app)
        self.assertIn("accountById(tx?.bankAccountId)?.currency", app)
        self.assertIn("const currency = normalizeCurrencyCode(bankAccount?.currency || 'EUR')", app)
        self.assertIn('id="accountKindInput"', html)
        self.assertIn('id="accountCurrencyInput"', html)
        self.assertIn('Valuta conto', html)
        self.assertNotIn('Valuta conto liquido', html)
        self.assertNotIn("data-account-currency", app)
        self.assertIn("def state_transition_error(old_state, new_state):", SERVER)
        self.assertIn("if old_currency != new_currency:", SERVER)
        self.assertIn("transaction_links_account(previous_tx, account_id)", SERVER)


    def test_existing_account_currency_is_immutable_and_linked_account_cannot_be_deleted(self):
        self.assertIn("def state_transition_error(old_state, new_state):", SERVER)
        self.assertIn("if old_currency != new_currency:", SERVER)
        self.assertIn("Impossibile eliminare il conto: contiene movimenti registrati.", SERVER)
        self.assertIn("state_transition_error(old_state, state)", SERVER)

    def test_theme_controller_persists_to_server_and_uses_csrf(self):
        js = (WWW / "theme.js").read_text(encoding="utf-8")
        self.assertIn("isMobile() ? '/api/mobile/theme' : '/api/ui/theme'", js)
        self.assertIn("fetch(endpoint()", js)
        self.assertIn("'X-CSRF-Token':csrf", js)
        self.assertIn("body:JSON.stringify({theme:next})", js)
        self.assertIn("app-theme-change", js)
        self.assertIn("theme-toggle-label", js)
        self.assertIn("aria-checked", js)
        self.assertIn("/manifest-dark.webmanifest", js)
        self.assertIn("/mobile-dark.webmanifest", js)


if __name__ == "__main__":
    unittest.main()
