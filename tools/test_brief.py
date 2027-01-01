import unittest
from html import escape
from tools.site import front, read, report


class BriefTest(unittest.TestCase):
    def test_grouped_and_legacy(self):
        day = '2027-01-01'
        _, _, brief, notes, _, groups = read(day)
        self.assertIn('📱 网卡接收', groups.values())
        self.assertTrue(any(n.startswith('安卓手机 · fpvDROID｜') for n in notes))
        self.assertTrue(any(n.startswith('Radxa Zero 3W · waybeam-sdr｜') for n in notes))
        brief = escape(brief)
        for page in (front(day, 2), report(day)):
            self.assertIn(f'<textarea hidden id="brief-text">{brief}</textarea>', page)
            visible = page.replace(brief, '')
            for group in groups.values():
                self.assertIn(f'<h3>{group}</h3>', visible)
            for note in notes:
                title, _, body = note.partition('。')
                self.assertIn(f'>{escape(title)}<', visible)
                self.assertIn(escape(body), visible)
            self.assertIn('#details">技术详报', visible)
            self.assertIn('matrix/">兼容性矩阵', visible)
        self.assertIn('<h2 id="brief">本期速览</h2><ol>', report('2026-12-31'))
