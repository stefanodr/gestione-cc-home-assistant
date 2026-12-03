import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WWW = ROOT / "gestione_cc" / "www"


class TransactionPostItTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = (WWW / "app.js").read_text(encoding="utf-8")
        cls.html = (WWW / "index.html").read_text(encoding="utf-8")

    def test_transaction_list_has_icon_column_only_when_note_exists(self):
        self.assertIn("function transactionHasPostIt(tx)", self.app)
        self.assertIn("transactionHasPostIt(item)", self.app)
        self.assertIn('data-postit-view-tx="${safeText(item.id)}"', self.app)
        self.assertIn('<th aria-label="Post-it"></th>', self.html)
        self.assertIn('data-postit-edit-tx="${safeText(item.id)}"', self.app)

    def test_full_transaction_post_it_can_be_saved_and_removed(self):
        self.assertIn("tx.postIt = value", self.app)
        self.assertIn("delete tx.postIt", self.app)
        self.assertIn("id=" + '"postItModal"', self.html)
        self.assertIn("id=" + '"postItText"', self.html)

    def test_split_rows_have_independent_post_its(self):
        self.assertIn("querySelectorAll('.split-postit')", self.app)
        self.assertIn("row.dataset.postIt", self.app)
        self.assertIn("{ postIt: row.dataset.postIt }", self.app)
        self.assertIn("openPostItEditor(splitEditingId, 'split'", self.app)

    def test_post_it_catalog_and_advanced_search_are_persisted(self):
        self.assertIn("state.postItLabels", self.app)
        self.assertIn("postItCatalog()", self.app)
        self.assertIn("const postIt = get('searchPostIt')", self.app)
        self.assertIn("if (f.postIt && !postItHaystack.includes(f.postIt)) return false;", self.app)
        self.assertIn("$('#searchPostIt').value=c.postIt||''", self.app)


if __name__ == "__main__":
    unittest.main()
