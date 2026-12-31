"""Offline checks for evidence leads. Run python3 -m unittest discover -s tools."""
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'skills/dji-fpv-daily/scripts'))
import scan


class EvidenceTest(unittest.TestCase):
    start = scan.stamp('2026-12-28T00:00')
    end = scan.stamp('2026-12-29T00:00')

    def test_release_and_units(self):
        self.assertFalse(scan.signals('NTSC at 20 MS/s'))
        for term in ('实机验证', '真机测试', '连续运行', '台架', 'bench'):
            self.assertIn('稳定性', scan.signals(term))
        row = dict(isPrerelease=False, tagName='v1', url='release', publishedAt='2026-12-27T16:01Z',
                   description='实飞冻结。Light to screen latency 29 ms.')
        data = dict(releases={'nodes':[row]}, issues={'nodes':[]}, pullRequests={'nodes':[]})
        event, = scan.events(data, self.start, self.end)
        self.assertEqual(set(event[4]), {'稳定性', '延迟'})
        self.assertEqual(event[0], '2026-12-28T00:01:00+08:00')

    @patch.object(scan, 'github')
    def test_old_issue_new_reply(self, api):
        now = '2026-12-28T07:00Z'
        old = '2026-12-24T07:00Z'
        data = dict(nameWithOwner='org/project', pullRequests={'nodes':[]},
                    issues={'nodes':[dict(url='issue', title='video', updatedAt=now)]})
        row = dict(html_url='issue#reply', created_at=old, body='flight freeze', updated_at=now)
        api.side_effect = [[dict(row, updated_at=old)]*100, [row, dict(row, updated_at='2026-12-30T00:00Z')]]
        event, = scan.comments(data, self.start, self.end)
        self.assertEqual(event[1:4], ['comment-edit','video','issue#reply'])
        self.assertIn('稳定性', event[4])

    @patch.object(scan.subprocess, 'run')
    def test_document_snapshot(self, run):
        run.return_value.stdout = '[{"sha":"abc","commit":{"committer":{"date":"2026-12-28T00:00Z"}}}]'
        source = '### 08　实测\nhttps://github.com/org/project/blob/main/docs/LATENCY.md'
        event, = scan.documents(source, self.start, self.end)
        self.assertIn('path=docs%2FLATENCY.md', run.call_args.args[0][2])
        self.assertEqual(event[3], 'https://github.com/org/project/blob/abc/docs/LATENCY.md')
