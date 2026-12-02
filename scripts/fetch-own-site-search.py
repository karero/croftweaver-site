#!/usr/bin/env python3
"""Ask Google Search Console for the case study's daily figures, page by page.

    ~/.config/gsc-insights/venv/bin/python scripts/fetch-own-site-search.py

Run it after the weekly AI check and before scripts/export-own-site.py, which reads the file it writes:
~/.config/gsc-insights/reports/croftweaver.com/own-site-search.json (--out names another). The property
croftweaver.com also holds guide.croftweaver.com, so the export needs each page's address to leave the
guide out. Read-only at Google. It uses the sign-in and the request code of the search-console-insights
skill (--skill names its scripts folder) and never opens a browser.
"""
import argparse
import datetime
import json
import os
import sys

PROPERTY = 'sc-domain:croftweaver.com'
START = datetime.date(2026, 10, 1)  # before the property's first day, 11 October 2026

parser = argparse.ArgumentParser(description='Fetch the case study\'s Search Console figures, page by page.')
parser.add_argument('--out', default=os.path.expanduser('~/.config/gsc-insights/reports/croftweaver.com/own-site-search.json'))
parser.add_argument('--skill', default=os.path.expanduser('~/.claude/skills/search-console-insights/scripts'))
args = parser.parse_args()
sys.path.insert(0, args.skill)
import search_report as report  # noqa: E402

today = datetime.date.today()
service = report.make_service()
body = {'startDate': START.isoformat(), 'endDate': today.isoformat(), 'dataState': 'final',
        'aggregationType': 'auto'}  # auto: by page when a query names pages, else by property
# Google's own daily sum over the site's pages: the export compares it with the page rows.
own_pages = [{'filters': [{'dimension': 'page', 'operator': 'includingRegex',
                           'expression': r'^https?://(www\.)?croftweaver\.com/'}]}]
_, answer = report.run_query(service, PROPERTY, {**body, 'dimensions': ['date'], 'dataState': 'all'})
daily, _ = report.run_query(service, PROPERTY, {**body, 'dimensions': ['date']})
pages, _ = report.run_query(service, PROPERTY, {**body, 'dimensions': ['date', 'page']})
own, _ = report.run_query(service, PROPERTY, {**body, 'dimensions': ['date'], 'dimensionFilterGroups': own_pages})
incomplete = (answer.get('metadata') or {}).get('firstIncompleteDate')
if incomplete:
    finished = (datetime.date.fromisoformat(incomplete) - datetime.timedelta(days=1)).isoformat()
elif daily:
    finished = max(r['keys'][0] for r in daily)
else:
    sys.exit('fetch-own-site-search: Google returned no days (nothing written)')
with open(args.out + '.tmp', 'w') as f:
    json.dump({'fetched': today.isoformat(), 'property': PROPERTY, 'country': '', 'finished': finished,
               'daily': daily, 'pages': pages, 'own': own}, f, indent=1)
os.replace(args.out + '.tmp', args.out)
print(f'{args.out}: finished days up to {finished}, {len(pages)} page rows', file=sys.stderr)
