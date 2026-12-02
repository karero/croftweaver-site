import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
// Site-specific (not in the shipped suite): the skills catalogue's data, which the /skills test at the end of this file reads.
import { SKILLS, RELEASE, ADDED_SINCE, AS_OF } from '../src/data/skills';
import { PAGES, THEMES, contrastWarning } from './_helpers';
// Site-specific (not in the shipped suite): the words /proof uses for an AI-check result, called here with numbers of our own.
import { RESULTS_ONLY, sentence } from '../src/data/ai-words';

// Accessibility (WCAG 2.0/2.1 A + AA + best practice) on every page, in BOTH
// light and dark themes. Contrast that passes in light can fail in dark, so the
// full matrix runs. Text axe cannot measure (over an image or a gradient) is not a
// violation: it comes back in `incomplete`, and is printed as a warning (warn-only).
for (const path of PAGES) {
  for (const theme of THEMES) {
    test(`a11y — ${path} [${theme}]`, async ({ page }) => {
      await page.addInitScript((t) => {
        try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
      }, theme);
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
        .analyze();

      const undecided = contrastWarning(path, theme, results.incomplete);
      if (undecided) {
        console.warn('⚠ a11y contrast: ' + undecided);
        test.info().annotations.push({ type: 'warning', description: undecided });
      }

      const summary = results.violations.map((v) => ({
        id: v.id, impact: v.impact, nodes: v.nodes.length,
      }));
      expect(JSON.stringify(summary, null, 2)).toBe('[]');
    });
  }
}

// The `incomplete` list from a real axe run (text over a background image, a gradient and an <img>), read
// through the same function as above: the warning names each element and axe's reason.
test('a11y — contrast axe could not decide is reported from a real axe answer', () => {
  const capture = JSON.parse(readFileSync(join(process.cwd(), 'tests', 'fixtures', 'axe-core-4.14.0-playwright-4.14.0-incomplete.json'), 'utf8'));
  expect(contrastWarning('/probe', 'light', capture.incomplete)).toBe(
    '/probe [light]: axe could not decide the contrast of 3 element(s); look at them by eye: ' +
    "div:nth-child(2) > p (Element's background color could not be determined due to a background image) | " +
    "div:nth-child(3) > p (Element's background color could not be determined due to a background gradient) | " +
    "div:nth-child(4) > p (Element's background color could not be determined because element contains an image node)",
  );
  expect(contrastWarning('/probe', 'light', [])).toBeNull();
  expect(contrastWarning('/probe', 'light', [{ id: 'aria-valid-attr', nodes: capture.incomplete[0].nodes }])).toBeNull();
});

// Site-specific (not in the shipped suite): the closed pages are scanned above, so a header group that is OPEN
// is scanned here, in both themes: its button, its list and the colours of both. A group is a button that opens a
// list of links under it (NAV in src/config.ts); axe sees the list only while it is open.
for (const theme of THEMES) {
  test(`a11y — an open header group [${theme}]`, async ({ page }) => {
    await page.addInitScript((t) => {
      try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
    }, theme);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/skills');
    await page.evaluate(() => document.fonts.ready);
    const button = page.locator('.site-header nav .group-button').first();
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze();
    const summary = results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }));
    expect(JSON.stringify(summary, null, 2)).toBe('[]');
  });
}

// Site-specific (not in the shipped suite): the header logo is an inline SVG whose ink is
// currentColor, so it follows the theme. Axe checks text contrast, not a graphic's
// colours, and a logo file exported with a fixed colour would vanish on one theme. So, per
// theme: every drawing element of the logo is visible, has a size, and paints only in the
// header link's colour, and that colour stands out from the page background at 3:1 (the
// WCAG threshold for graphics; logos are exempt, we hold ours to it anyway).
const DRAWING = 'path, rect, circle, ellipse, line, polyline, polygon, text, use, image';
const brandFile = (f: string) => readFileSync(new URL(`../src/assets/brand/${f}`, import.meta.url), 'utf8');
for (const theme of THEMES) {
  test(`a11y — header logo follows the theme [${theme}]`, async ({ page }) => {
    await page.addInitScript((t) => {
      try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
    }, theme);
    await page.goto('/');
    const logo = await page.evaluate(({ drawing, expected }) => {
      const brand = document.querySelector('.brand');
      const svg = brand?.querySelector<SVGSVGElement>('svg');
      if (!brand || !svg) return null;
      // Parse the file with the page's own HTML parser, so both sides are serialized the
      // same way: equivalent markup (self-closing tags, quoting) compares equal.
      const parsed = document.createElement('template');
      parsed.innerHTML = expected.trim();
      const ink = getComputedStyle(brand).color;
      // Opacity does not inherit, so multiply it up the whole chain: a transparent group
      // or header hides the logo as surely as a transparent path.
      const opacity = (el: Element | null) => {
        let product = 1;
        for (; el; el = el.parentElement) product *= Number(getComputedStyle(el).opacity);
        return product;
      };
      const parts = [...svg.querySelectorAll<SVGGraphicsElement>(drawing)].map((el) => {
        const cs = getComputedStyle(el);
        let box = { width: 0, height: 0 };
        try { box = el.getBBox(); } catch { /* not rendered: stays 0 x 0 */ }
        const paints = [
          cs.fill !== 'none' && Number(cs.fillOpacity) > 0 ? cs.fill : null,
          cs.stroke !== 'none' && Number(cs.strokeOpacity) > 0 && parseFloat(cs.strokeWidth) > 0 ? cs.stroke : null,
        ].filter((p): p is string => p !== null);
        const shown = cs.display !== 'none' && cs.visibility === 'visible' && opacity(el) > 0;
        return { tag: el.tagName, paints, shown, sized: box.width > 0 && box.height > 0 };
      });
      let el: Element | null = brand;
      let bg = 'rgba(0, 0, 0, 0)';
      while (el && /rgba\(.*, 0\)$|transparent/.test(bg)) {
        bg = getComputedStyle(el).backgroundColor;
        el = el.parentElement;
      }
      const rect = svg.getBoundingClientRect();
      const { width: vbWidth, height: vbHeight } = svg.viewBox.baseVal;
      return { theme: document.documentElement.dataset.theme, ink, bg, parts,
        svgCount: brand.querySelectorAll('svg').length,
        sameMarkup: svg.outerHTML === parsed.content.firstElementChild?.outerHTML,
        svgShown: opacity(svg) > 0 && getComputedStyle(svg).visibility === 'visible' && rect.height > 0,
        ratio: rect.width / rect.height, vbRatio: vbWidth / vbHeight };
    }, { drawing: DRAWING, expected: brandFile('lockup-horizontal-theme.svg') });
    expect(logo, 'header logo (.brand svg) is missing').not.toBeNull();
    expect(logo!.theme, 'the requested theme was not applied').toBe(theme);
    // The header must show the checked theme copy itself, and nothing beside it.
    expect(logo!.svgCount, 'the header link holds more than the logo').toBe(1);
    expect(logo!.sameMarkup, 'the header logo is not lockup-horizontal-theme.svg').toBe(true);
    expect(logo!.svgShown, 'the logo is hidden or has no height').toBe(true);
    expect(Math.abs(logo!.ratio / logo!.vbRatio - 1), 'the logo is drawn out of proportion').toBeLessThan(0.02);
    expect(logo!.parts.length, 'the logo has no drawing elements').toBeGreaterThan(0);
    for (const part of logo!.parts) {
      expect(part.shown && part.sized, `a <${part.tag}> in the logo is hidden or has no size`).toBe(true);
      expect(part.paints.length, `a <${part.tag}> in the logo paints nothing`).toBeGreaterThan(0);
      for (const paint of part.paints) expect(paint, `a <${part.tag}> paints ${paint}, not the header colour`).toBe(logo!.ink);
    }
    expect(logo!.ink, 'header colour is not an rgb() value').toMatch(/^rgb\(/);
    expect(logo!.bg, 'page background is not an opaque rgb() value').toMatch(/^rgb\(/);
    const lum = (c: string) => {
      const [r, g, b] = (c.match(/[\d.]+/g) || []).slice(0, 3).map((v) => {
        const s = Number(v) / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const [hi, lo] = [lum(logo!.ink), lum(logo!.bg)].sort((a, b) => b - a);
    expect((hi + 0.05) / (lo + 0.05), 'logo colour against the page background').toBeGreaterThanOrEqual(3);
  });
}

// The header's theme copy must stay the dark-ink design file with only the documented
// edits (BRAND.md, Logo), so a new logo from the designer cannot leave the old one in
// the header unnoticed. Any difference fails: remake the copy, or update this recipe.
test('a11y — header logo copy matches the design file', () => {
  const made = brandFile('lockup-horizontal-dark-ink.svg')
    .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
    .replace(/ xmlns:c2pa="[^"]*"/, '')
    .replace(/ width="\d+" height="\d+"/, '')
    .replace(' role="img" aria-label="Croftweaver"', ' aria-hidden="true"')
    .replaceAll('#1a1f1b', 'currentColor');
  expect(brandFile('lockup-horizontal-theme.svg').trim()).toBe(made.trim());
});

// Site-specific (not in the shipped suite): the two charts on /proof are inline SVG that
// the build draws from the CSV files a visitor can download (src/components/ClicksChart.astro
// and AiCheckChart.astro). Axe cannot read a picture, and a chart can mislead while every
// other test stays green: a line drawn from other numbers than the file holds, an axis that
// hides the low end, a month label under the wrong day. So these tests read the drawing back
// and compare it with the files, then check its colours per theme and its size on a phone.
const csvRows = (file: string) =>
  readFileSync(new URL(`../public/data/${file}`, import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1).map((line) => line.split(','));
const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// Names in a sentence, as the page writes them: "A", "A and B", "A, B and C".
const list = (names: string[]) => (names.length < 3 ? names.join(' and ') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);
// A whole-word match, so "50" is not found inside "150".
const word = (text: string) => new RegExp(`\\b${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);

test('a11y — the clicks chart on /proof draws the published CSV', async ({ page }) => {
  const days = csvRows('genai-wednesday-de-search-console.csv').map(([date, clicks]) => ({ date: date!, clicks: Number(clicks) }));
  // The clicks in the 28 days up to each date, from the first date with a full 28 days.
  const expected = days.slice(27).map((d, i) => ({ date: d.date, clicks: days.slice(i, i + 28).reduce((n, x) => n + x.clicks, 0) }));
  const high = Math.max(...expected.map((e) => e.clicks));
  const peak = expected.find((e) => e.clicks === high)!;
  const [start, last] = [expected[0]!, expected.at(-1)!];

  await page.goto('/proof');
  const svg = page.locator('svg[data-chart="clicks"]');
  await expect(svg, 'no clicks chart on /proof').toHaveCount(1);

  // A name and a description that say what the picture shows, with the numbers of the data.
  await expect(svg).toHaveAttribute('role', 'img');
  await expect(svg, 'the chart has no accessible name').toHaveAccessibleName(/\S/);
  // Each phrase pins a number to what it is, so a value that also occurs elsewhere in the
  // text (28, 13, 2026) cannot pass for the wrong one.
  for (const part of [`starts at ${start.clicks} clicks`, `${peak.clicks} on ${longDate(peak.date)}`, `ends at ${last.clicks}`, `from ${longDate(start.date)} to ${longDate(last.date)}`]) {
    await expect(svg, `the chart's description does not say "${part}"`).toHaveAccessibleDescription(word(part));
  }
  await expect(svg.locator('.axis-title'), 'the chart does not say what its numbers are').toHaveText(/28 days/);
  await expect(page.locator('#search p strong').first(), 'the clicks in the text and the end of the line differ').toHaveText(`${last.clicks} clicks`);
  await expect(page.locator('#search table'), 'the same clicks must also be in a table').toHaveCount(1);

  const c = await svg.evaluate((el) => {
    const num = (node: Element, name: string) => Number(node.getAttribute(name));
    const line = el.querySelector('polyline.line');
    return {
      from: line?.getAttribute('data-from'), to: line?.getAttribute('data-to'),
      points: (line?.getAttribute('points') ?? '').trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number]),
      ticks: [...el.querySelectorAll('line[data-tick]')].map((l) => ({ value: num(l, 'data-tick'), x1: num(l, 'x1'), x2: num(l, 'x2'), y: num(l, 'y1') })),
      markers: [...el.querySelectorAll('circle[data-marker]')].map((m) => ({ kind: m.getAttribute('data-marker'), date: m.getAttribute('data-date'), clicks: num(m, 'data-clicks'), cx: num(m, 'cx'), cy: num(m, 'cy') })),
      months: [...el.querySelectorAll('text[data-date]')].map((t) => ({ date: t.getAttribute('data-date')!, name: t.textContent!.trim(), x: num(t, 'x') })),
      tickLabels: [...el.querySelectorAll('text[data-tick-label]')].map((t) => ({ value: num(t, 'data-tick-label'), text: t.textContent!.trim(), y: num(t, 'y') })),
      valueLabels: [...el.querySelectorAll('text[data-for]')].map((t) => ({ kind: t.getAttribute('data-for'), text: t.textContent!.trim() })),
    };
  });

  // One point per date of the series, from the first date to the last.
  expect(c.points.length, 'the line has a different number of points than the CSV gives').toBe(expected.length);
  expect([c.from, c.to]).toEqual([start.date, last.date]);

  // The axis starts at zero, rises in equal steps and reaches the highest value without
  // leaving the line squashed into its lower half.
  const ticks = [...c.ticks].sort((a, b) => a.value - b.value);
  expect(ticks.length, 'the axis has fewer than two gridlines').toBeGreaterThan(1);
  expect(ticks[0]!.value, 'the axis must start at zero').toBe(0);
  const valueStep = ticks[1]!.value - ticks[0]!.value;
  const pixelStep = ticks[0]!.y - ticks[1]!.y;
  ticks.forEach((t, i) => {
    expect(t.value, 'the axis labels rise in unequal steps').toBe(i * valueStep);
    expect(Math.abs(ticks[0]!.y - t.y - i * pixelStep), 'the gridlines are unequally spaced').toBeLessThan(0.05);
  });
  const ceiling = ticks.at(-1)!.value;
  expect(ceiling, 'the axis stops below the highest value').toBeGreaterThanOrEqual(high);
  expect(ceiling - high, 'the axis reaches more than a step above the highest value').toBeLessThanOrEqual(valueStep);

  // What the reader sees: each gridline has one label that says its value, at its height.
  expect(c.tickLabels.length, 'an axis label has no gridline, or a gridline has none').toBe(ticks.length);
  for (const t of ticks) {
    const labels = c.tickLabels.filter((l) => l.value === t.value);
    expect(labels.length, `the gridline at ${t.value} has ${labels.length} labels`).toBe(1);
    expect(labels[0]!.text, `the label at the ${t.value} gridline reads "${labels[0]!.text}"`).toBe(String(t.value));
    expect(Math.abs(labels[0]!.y - t.y), `the ${t.value} label is not at its gridline`).toBeLessThan(0.05);
  }

  // Every point sits at the height its clicks have on the axis, and the points are evenly
  // spaced from one end of the axis to the other.
  const perClick = pixelStep / valueStep;
  const [first, end] = [c.points[0]!, c.points.at(-1)!];
  expect([first[0], end[0]], 'the line does not run the width of the axis').toEqual([ticks[0]!.x1, ticks[0]!.x2]);
  const xStep = (end[0] - first[0]) / (expected.length - 1);
  c.points.forEach(([x, y], i) => {
    const clicks = (ticks[0]!.y - y) / perClick;
    expect(Math.abs(clicks - expected[i]!.clicks), `${expected[i]!.date} is drawn at ${clicks.toFixed(2)} clicks, the CSV gives ${expected[i]!.clicks}`).toBeLessThan(0.05);
    expect(Math.abs(x - (first[0] + i * xStep)), `${expected[i]!.date} is drawn out of place sideways`).toBeLessThan(0.05);
  });

  // The month labels sit under the first day of their month. The two numbers on the line
  // belong to the highest and to the last point, and their markers sit on the line.
  expect(c.months.map((m) => m.date), 'a first of the month has no label, or a label has no date').toEqual(expected.filter((e) => e.date.endsWith('-01')).map((e) => e.date));
  for (const m of c.months) {
    const i = expected.findIndex((e) => e.date === m.date);
    expect(Math.abs(m.x - c.points[i]![0]), `the label ${m.name} is not under ${m.date}`).toBeLessThan(0.05);
    expect(m.name).toBe(new Date(`${m.date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }));
  }
  for (const [kind, want] of [['peak', peak], ['latest', last]] as const) {
    const m = c.markers.find((x) => x.kind === kind);
    expect(m, `the ${kind} marker is missing`).toBeDefined();
    expect([m!.date, m!.clicks], `the ${kind} marker is for the wrong point`).toEqual([want.date, want.clicks]);
    expect([m!.cx, m!.cy], `the ${kind} marker is not on the line`).toEqual(c.points[expected.findIndex((e) => e.date === want.date)]);
    expect(c.valueLabels.filter((l) => l.kind === kind).map((l) => l.text), `the number shown for the ${kind} point`).toEqual([String(want.clicks)]);
  }
});

// Site-specific (not in the shipped suite): /proof says the rise in clicks had begun before the
// first of the two events it names, and gives two 28-day totals for it. A visitor can add them
// up from the download, so the page must show what the file gives: the 28 days up to the day
// before the event of 17 June 2026, and the 28 days up to two weeks before that. The days are
// written out here on purpose. If the events on the page change, this test has to be read again.
test('proof — the sentence on when the rise began gives the totals the published CSV gives', async ({ page }) => {
  const days = csvRows('genai-wednesday-de-search-console.csv').map(([date, clicks]) => ({ date: date!, clicks: Number(clicks) }));
  const totalUpTo = (iso: string) => {
    const end = days.findIndex((d) => d.date === iso);
    expect(end, `the CSV has no full 28 days up to ${iso}`).toBeGreaterThanOrEqual(27);
    return days.slice(end - 27, end + 1).reduce((n, d) => n + d.clicks, 0);
  };
  const [eve, earlier] = ['2026-06-16', '2026-06-02'] as const;

  await page.goto('/proof');
  const sentence = page.locator('#search p', { hasText: 'The rise had begun' });
  await expect(sentence, 'the sentence on when the rise began is missing or there are two').toHaveCount(1);
  // The source wraps the paragraph, so its text is read with every run of white space as one space.
  const text = (await sentence.innerText()).replace(/\s+/g, ' ');
  for (const part of [
    `the 28 days up to ${longDate(eve)}, the day before it, had ${totalUpTo(eve)} clicks`,
    `the 28 days up to ${longDate(earlier)} had ${totalUpTo(earlier)}`,
  ]) {
    expect(text, `the sentence does not say "${part}"`).toMatch(word(part));
  }
});

test('a11y — the AI check chart on /proof draws the published CSV', async ({ page }) => {
  const rows = csvRows('genai-wednesday-de-ai-check.csv').map(([date, engine, mode, , answers, named, cited, failed]) =>
    ({ date: date!, engine: engine!, mode: mode!, answers: Number(answers), named: Number(named), cited: Number(cited), failed: Number(failed) }));
  const latest = rows.map((r) => r.date).sort().at(-1)!;
  const today = rows.filter((r) => r.date === latest);
  const counts = (engine: string, mode: string) => {
    const rs = today.filter((r) => r.engine === engine && r.mode === mode);
    if (rs.length === 0) return null;
    const answers = rs.reduce((n, r) => n + r.answers, 0);
    const named = rs.reduce((n, r) => n + r.named, 0);
    return { named, unnamed: answers - named, failed: rs.reduce((n, r) => n + r.failed, 0) };
  };
  const total = (mode: string) => {
    const rs = today.filter((r) => r.mode === mode);
    return `${rs.reduce((n, r) => n + r.named, 0)} of ${rs.reduce((n, r) => n + r.answers, 0)}`;
  };
  const failedCalls = (mode: string) => {
    const n = today.filter((r) => r.mode === mode).reduce((sum, r) => sum + r.failed, 0);
    return n === 0 ? 'no call failed' : `${n} ${n === 1 ? 'call' : 'calls'} failed`;
  };

  await page.goto('/proof');
  const svg = page.locator('svg[data-chart="ai"]');
  await expect(svg, 'no AI check chart on /proof').toHaveCount(1);
  await expect(svg).toHaveAttribute('role', 'img');
  await expect(svg, 'the chart has no accessible name').toHaveAccessibleName(/\S/);
  for (const part of [longDate(latest), `${total('with_search')} answers named the site, and ${failedCalls('with_search')}`, `${total('without_search')} did, and ${failedCalls('without_search')}`]) {
    await expect(svg, `the chart's description does not say "${part}"`).toHaveAccessibleDescription(word(part));
  }
  await expect(page.locator('#ai table'), 'the same results must also be in a table').toHaveCount(1);

  // Colour alone must not tell the marks apart (WCAG 1.4.1): the three kinds differ in shape
  // or fill, in the legend and in the chart, and a mark in the chart looks like its legend entry.
  const KINDS = ['named', 'unnamed', 'failed'];
  const look = (scope: string, kind: string) => page.locator(`${scope} .${kind}`).first().evaluate((el) => {
    // The shape (box and outline length), the fill, and the stroke that draws it.
    const shape = el as SVGGeometryElement;
    const box = shape.getBBox();
    const cs = getComputedStyle(el);
    return [el.tagName, cs.fill === 'none' ? 'hollow' : 'filled', `${box.width.toFixed(1)} x ${box.height.toFixed(1)}`, `outline ${shape.getTotalLength().toFixed(1)}`,
      cs.stroke === 'none' ? 'no stroke' : `stroke ${cs.strokeWidth} ${cs.strokeLinecap} ${cs.strokeLinejoin} dashes ${cs.strokeDasharray} ${cs.strokeDashoffset}`].join(', ');
  });
  // The words next to each legend mark, so a swapped legend cannot misname a mark.
  const SAYS = { named: /^\s*Named the site\s*$/, unnamed: /^\s*Answered, did not name it\s*$/, failed: /^\s*Call failed\s*$/ };
  for (const kind of KINDS) {
    await expect(page.locator('.legend li').filter({ has: page.locator(`.${kind}`) }), `the legend entry for the ${kind} mark says something else`).toHaveText(SAYS[kind as keyof typeof SAYS]);
  }
  const legend = await Promise.all(KINDS.map((kind) => look('.legend', kind)));
  expect(new Set(legend).size, `the legend marks look alike apart from colour: ${legend.join(', ')}`).toBe(KINDS.length);
  for (const [i, kind] of KINDS.entries()) {
    if ((await svg.locator(`[data-mark="${kind}"]`).count()) > 0) {
      expect(await look('svg[data-chart="ai"]', kind), `a ${kind} mark in the chart does not look like its legend entry`).toBe(legend[i]);
    }
  }

  const { cells, labels, heads } = await svg.evaluate((el) => {
    const inCell = (g: Element, kind: string) => g.querySelectorAll(`[data-mark="${kind}"]`).length;
    // Where a mark is drawn, not what it says about itself: its box and the centre of it.
    // A stroke and its round caps reach half a stroke width beyond the box, so a dash (a box of
    // no height) still has a size and two dashes drawn on one spot still overlap.
    const box = (m: Element) => {
      const b = (m as SVGGraphicsElement).getBBox();
      const cs = getComputedStyle(m);
      const half = cs.stroke === 'none' ? 0 : parseFloat(cs.strokeWidth) / 2;
      return [b.x - half, b.y - half, b.x + b.width + half, b.y + b.height + half];
    };
    return {
      cells: [...el.querySelectorAll('g[data-engine]')].map((g) => ({
        engine: g.getAttribute('data-engine')!, mode: g.getAttribute('data-mode')!,
        named: inCell(g, 'named'), unnamed: inCell(g, 'unnamed'), failed: inCell(g, 'failed'),
        words: g.querySelector('text')?.textContent?.trim() ?? '',
        marks: [...g.querySelectorAll('[data-mark]')].map((m) => box(m)),
      })),
      labels: [...el.querySelectorAll('text.label')].map((t) => ({ engine: t.getAttribute('data-engine')!, text: t.textContent!.trim(), y: Number(t.getAttribute('y')) })),
      heads: [...el.querySelectorAll('text.head')].map((t) => ({ text: t.textContent!.trim(), x: Number(t.getAttribute('x')) })),
    };
  });

  // The names and the column headings are the table's: the same words, in the same order.
  expect(labels.map((l) => l.text), 'the assistants in the chart and in the table differ').toEqual((await page.locator('#ai tbody th').allTextContents()).map((t) => t.trim()));
  expect([`${heads[0]!.text} ${heads[1]!.text}`, `${heads[2]!.text} ${heads[3]!.text}`], 'the column headings in the chart and in the table differ')
    .toEqual((await page.locator('#ai thead th').allTextContents()).slice(1).map((t) => t.trim()));

  // An assistant whose every call failed is named in the description and in the caption: a
  // row of dashes must not be read as a verdict on the site.
  // The cell of an assistant in a mode, found by the assistant's name in the table.
  const tableCellOf = (engine: string, mode: string) => page.locator('#ai tbody tr')
    .filter({ has: page.locator('th', { hasText: new RegExp(`^${labels.find((l) => l.engine === engine)!.text.replace(/[()]/g, '\\$&')}$`) }) })
    .locator('td').nth(mode === 'with_search' ? 0 : 1);
  // The three lists about who was asked or run, which the page reads in src/data/proof.ts, read here as text.
  const source = readFileSync(new URL('../src/data/proof.ts', import.meta.url), 'utf8');
  const listIn = (pattern: string) => (source.match(new RegExp(pattern))?.[1]?.match(/['"][a-z-]+['"]/g) ?? []).map((s) => s.slice(1, -1));
  // "Named and cited" says that the same answers did both. The file's totals show it only when each is all of the
  // answers; equal totals short of that could come from different answers. So a result says it if and only if the
  // totals prove it, and never for an assistant in RESULTS_ONLY (its count is not a citation count). Said of text that
  // sentence() built from the file's counts, stated here from the numbers and not from the text's own: a rule that
  // merges on equal totals, or never merges, fails here whatever it prints.
  const mergedIffProved = (text: string, what: string, engine: string, t: { answers: number; named: number; cited: number }) => {
    const proved = !RESULTS_ONLY.includes(engine) && t.answers > 0 && t.named === t.answers && t.cited === t.answers;
    expect(/and cited the site/i.test(text), proved
      ? `${what}: every answer named and cited the site, so the text should say so`
      : `${what}: the text says "named and cited", but the file's totals (${t.named} named, ${t.cited} cited, of ${t.answers} answers) do not show that every answer did both`).toBe(proved);
  };
  // The last result of an assistant in a mode as the table gives it: the most recent earlier day on
  // which it answered, and whether the answers also cited the site and whether calls failed.
  const lastResult = (engine: string, mode: string) => {
    const earlier = rows.filter((r) => r.engine === engine && r.mode === mode && r.date < latest);
    const day = [...new Set(earlier.map((r) => r.date))].sort().reverse()
      .find((d) => earlier.filter((r) => r.date === d).reduce((n, r) => n + r.answers, 0) > 0);
    if (!day) return '';
    const rs = earlier.filter((r) => r.date === day);
    const sum = (key: 'answers' | 'named' | 'cited' | 'failed') => rs.reduce((n, r) => n + r[key], 0);
    const failed = sum('failed');
    const counts = { answers: sum('answers'), named: sum('named'), cited: sum('cited') };
    const said = sentence({ engine, ...counts }, 'named');
    mergedIffProved(said, `${engine}, ${mode}, last result`, engine, counts);
    return ` On ${longDate(day)} it ${said}${failed ? ` ${failed} ${failed === 1 ? 'call' : 'calls'} failed.` : ''}`;
  };
  const failedAll = [...new Set(today.map((r) => r.engine))].filter((e) => {
    const modes = [...new Set(today.filter((r) => r.engine === e).map((r) => r.mode))];
    return modes.every((m) => {
      const rs = today.filter((r) => r.engine === e && r.mode === m);
      return rs.reduce((n, r) => n + r.answers, 0) === 0 && rs.reduce((n, r) => n + r.failed, 0) > 0;
    });
  });
  if (failedAll.length > 0) {
    const said = `Every call to ${list(labels.filter((l) => failedAll.includes(l.engine)).map((l) => l.text))} failed`;
    await expect(svg, `the chart's description does not say "${said}"`).toHaveAccessibleDescription(word(said));
    await expect(page.locator('#ai figcaption'), `the caption does not say "${said}"`).toContainText(said);
    for (const engine of failedAll) {
      for (const mode of ['with_search', 'without_search']) {
        if (!today.some((r) => r.engine === engine && r.mode === mode)) continue;
        await expect(tableCellOf(engine, mode), `${engine}, ${mode}: the cell of an assistant whose every call failed`)
          .toHaveText(`No result: every call failed that day.${lastResult(engine, mode)}`);
      }
    }
  }

  // Every table cell that has answers says what the file says, in the words of sentence() (src/data/ai-words.ts:
  // the test further down pins those words with numbers of its own, for Perplexity and for the rest). Not read
  // here: a cell with no rows (not asked, or not run: the block below), and a cell whose every call failed (only
  // an assistant that failed in every mode is read, above; no day of the file has one that failed in one mode).
  for (const { engine } of labels) {
    for (const mode of ['with_search', 'without_search']) {
      const rs = today.filter((r) => r.engine === engine && r.mode === mode);
      const sum = (key: 'answers' | 'named' | 'cited' | 'failed') => rs.reduce((n, r) => n + r[key], 0);
      const failed = sum('failed');
      if (rs.length === 0 || sum('answers') === 0) continue;
      const counts = { answers: sum('answers'), named: sum('named'), cited: sum('cited') };
      const said = sentence({ engine, ...counts }, 'Named');
      mergedIffProved(said, `${engine}, ${mode}`, engine, counts);
      await expect(tableCellOf(engine, mode), `${engine}, ${mode}: the cell does not say what the file says`)
        .toHaveText(said + (failed ? ` ${failed} ${failed === 1 ? 'call' : 'calls'} failed.` : ''));
    }
  }

  // An assistant with rows on earlier days and none on the latest was not run that day: the
  // description and the page say so, and its table cell gives its last result with the day it
  // comes from. (Not the same as one the check never asks in that mode.)
  const ranOnLatest = new Set(today.map((r) => r.engine));
  // Every assistant in the chart with no rows on the latest day was declared not run (the build stops
  // otherwise), one that has no earlier rows either included.
  const notRunEngines = labels.map((l) => l.engine).filter((e) => !ranOnLatest.has(e));
  // The three lists the page reads in src/data/proof.ts, read here as text: the search products (no
  // mode without web search), the assistants the check does not ask with web search, and the
  // assistants declared not run on the latest day. The last must be exactly those with no rows.
  const searchOnly = listIn('const SEARCH_ONLY = \\[([^\\]]*)\\]');
  const notAsked = listIn('const NOT_ASKED_WITH_SEARCH = \\[([^\\]]*)\\]');
  // The words are typed here, not read from the page's source, so the page cannot change them unseen. Gemini's
  // cell points to the row of Google AI Mode (built on Gemini), the nearest the table comes to Gemini with web search.
  const notAskedCell = (engine: string) => 'Not asked with web search.' + (engine === 'gemini' ? ' Google AI Mode, built on Gemini, has its own row. Answers from the Gemini app, asked by hand, are further down.' : '');
  const declared = listIn(`['"]${latest}['"]: \\[([^\\]]*)\\]`);
  expect([...declared].sort(), 'NOT_RUN in src/data/proof.ts differs from the assistants with no rows on the latest day').toEqual([...notRunEngines].sort());
  let notRunSaid = '';
  if (notRunEngines.length > 0) {
    // In the order of the chart's rows, which is the order the page uses.
    const names = labels.filter((l) => notRunEngines.includes(l.engine)).map((l) => l.text);
    const said = `${list(names)} ${names.length === 1 ? 'was' : 'were'} not run that day`;
    notRunSaid = said;
    await expect(svg, `the chart's description does not say "${said}"`).toHaveAccessibleDescription(word(said));
    // A paragraph of the page, not the section's text: the chart's hidden description says it too.
    await expect(page.locator('#ai p').filter({ hasText: said }), `the paragraph about the assistants not run reads otherwise`)
      .toHaveText(`${said}. The table shows ${names.length === 1 ? 'its last result, if it has one' : 'their last results, where they have any'}.`);
    for (const engine of notRunEngines) {
      for (const mode of ['with_search', 'without_search']) {
        const expectedCell = mode === 'without_search' && searchOnly.includes(engine) ? 'Always searches.'
          : mode === 'with_search' && notAsked.includes(engine) ? notAskedCell(engine)
          : `Not run that day.${lastResult(engine, mode)}`;
        await expect(tableCellOf(engine, mode), `${engine}, ${mode}: the cell of an assistant that was not run`).toHaveText(expectedCell);
      }
    }
  }

  // An assistant the check does not ask with web search says so in its cell on every day, not only on a day it was
  // declared not run (the loop above reads that case). Gemini's cell points to Google AI Mode, so that row must be in
  // the table, and the paragraph about Gemini says why the row is a separate thing and not the Gemini app.
  for (const engine of notAsked.filter((e) => !notRunEngines.includes(e))) {
    await expect(tableCellOf(engine, 'with_search'), `${engine}: the cell of an assistant the check does not ask with web search`).toHaveText(notAskedCell(engine));
  }
  if (notAsked.includes('gemini')) {
    expect(labels.some((l) => l.engine === 'google-ai-mode' && l.text === 'Google AI Mode'), "Gemini's cell points to a Google AI Mode row that the table does not have").toBe(true);
    const aboutGemini = page.locator('#ai p').filter({ hasText: 'The check does not ask Gemini with web search' });
    await expect(aboutGemini, "the paragraph about Gemini does not say that Google AI Mode is not the Gemini app")
      .toContainText("Google AI Mode is the nearest the table comes: Google said on 20 May 2025 that AI Mode uses a custom version of Gemini 2.5. It is Google's search answer and not the Gemini app, so it has its own row.");
    await expect(aboutGemini.getByRole('link', { name: /20 May 2025/ }), "the claim that AI Mode uses Gemini has no link to Google's statement")
      .toHaveAttribute('href', 'https://blog.google/products-and-platforms/products/search/google-search-ai-mode-update/');
    // Gemini's cell links further down to the answers asked by hand, so they must be there, in the paragraph it links to.
    await expect(tableCellOf('gemini', 'with_search').getByRole('link', { name: 'Answers from the Gemini app, asked by hand' }), "Gemini's cell has no link to the answers asked by hand")
      .toHaveAttribute('href', '#gemini-app');
    // The link lands on the first answer; the second is in the paragraph after it.
    const byHand = page.locator('#gemini-app');
    await expect(byHand, "the link in Gemini's cell does not lead to the answers asked by hand").toContainText('the maintainer of the site asked it by hand');
    for (const answer of ['On 10 October 2026, signed in on a phone', 'then named GenAI Wednesday first among the communities']) {
      await expect(byHand, `the paragraph the link leads to no longer gives the first answer asked by hand: "${answer}"`).toContainText(answer);
    }
    await expect(page.locator('#gemini-app + p'), 'the paragraph after the first answer no longer gives the second')
      .toContainText('a second asking on 12 October 2026 also named GenAI Wednesday');
    const below = await page.locator('#ai table').evaluate((t, p) => !!(t.compareDocumentPosition(p!) & Node.DOCUMENT_POSITION_FOLLOWING), await byHand.elementHandle());
    expect(below, "Gemini's cell says the answers asked by hand are further down, but they are above the table").toBe(true);
  }

  // Nobody named the site from memory: the page says why, next to the number, and only while that is
  // true as written (owner, 2026-10-08): some answers came from memory, none named the site, and with
  // web search some did. The check does not test why, so the text ends by saying so and calls the reason likely.
  // The date is the one the page gives in its section about the site.
  const sumOf = (mode: string, key: 'answers' | 'named') => today.filter((r) => r.mode === mode).reduce((n, r) => n + r[key], 0);
  const explainsZero = sumOf('without_search', 'answers') > 0 && sumOf('without_search', 'named') === 0 && sumOf('with_search', 'named') > 0;
  const why = page.locator('#ai p').filter({ hasText: 'Why the second number is zero' });
  if (explainsZero) {
    const launched = (await page.locator('#site time').first().textContent())!.trim();
    await expect(why, 'the page does not say why the number from memory is zero').toHaveText(
      'Why the second number is zero: an assistant recalls a name from memory mostly when it met that name often in the text it was trained on, '
      + 'and a name reaches that memory only when a new version of the model is trained. '
      + `The site launched on ${launched}, which is recent for that. `
      + 'Web search does not rely on that memory, which is the likely reason the first number is higher. '
      + 'The check only counts who names the site. It does not test why, and it asks one model per assistant, not always the largest.',
    );
  } else {
    await expect(why, 'the page explains a zero that is not there').toHaveCount(0);
  }

  // The sentence that introduces the questions names who was asked.
  await expect(page.locator('#ai > p').first(), 'the sentence that introduces the questions names the wrong assistants')
    .toContainText(notRunEngines.length > 0 ? 'the assistants it ran' : 'each assistant');

  // Every assistant in the CSV is drawn, with exactly one cell for each mode (a second cell
  // for one mode and none for the other would leave the count right and the chart wrong).
  const engines = [...new Set(cells.map((x) => x.engine))];
  for (const engine of engines) {
    for (const mode of ['with_search', 'without_search']) {
      expect(cells.filter((x) => x.engine === engine && x.mode === mode).length, `${engine} needs exactly one ${mode} cell`).toBe(1);
    }
  }
  for (const engine of new Set(today.map((r) => r.engine))) {
    expect(engines, `${engine} is in the CSV but not in the chart`).toContain(engine);
  }
  // Every cell shows the CSV's counts: marks where the assistant was asked, words where it was not.
  for (const cell of cells) {
    const want = counts(cell.engine, cell.mode);
    const shown = { named: cell.named, unnamed: cell.unnamed, failed: cell.failed };
    if (want) {
      expect(shown, `${cell.engine}, ${cell.mode}: the marks differ from the CSV`).toEqual(want);
      expect(cell.words, `${cell.engine}, ${cell.mode}: words and marks in one cell`).toBe('');
    } else {
      expect(shown, `${cell.engine}, ${cell.mode}: the CSV has no rows, so no marks`).toEqual({ named: 0, unnamed: 0, failed: 0 });
      // No rows on the latest day: by design (a search product has no mode without web search, one
      // assistant is not asked with it) or because the assistant was declared not run.
      const byDesign = cell.mode === 'without_search' && searchOnly.includes(cell.engine) ? 'Always searches'
        : cell.mode === 'with_search' && notAsked.includes(cell.engine) ? 'Not asked'
        : declared.includes(cell.engine) ? 'Not run' : null;
      expect(cell.words, `${cell.engine}, ${cell.mode}: the words for a cell with no rows`).toBe(byDesign);
    }
  }

  // Where the marks sit: each assistant's marks on its own row, next to its name; the rows
  // differ; the marks of one mode start in one column; and no two marks overlap, which
  // also shows a cell with more marks than the layout has room for.
  expect(new Set(labels.map((l) => l.engine)).size, 'an assistant is named twice').toBe(labels.length);
  expect(new Set(labels.map((l) => l.y)).size, 'two assistants share a row').toBe(labels.length);
  for (const cell of cells) {
    const label = labels.find((l) => l.engine === cell.engine);
    expect(label, `${cell.engine} has no name in the chart`).toBeDefined();
    for (const b of cell.marks) expect(Math.abs((b[1]! + b[3]!) / 2 - label!.y), `a mark of ${cell.engine} is not on its row`).toBeLessThan(0.05);
  }
  for (const mode of ['with_search', 'without_search']) {
    const starts = new Set(cells.filter((x) => x.mode === mode && x.marks.length > 0).map((x) => Math.min(...x.marks.map((b) => (b[0]! + b[2]!) / 2)).toFixed(1)));
    expect(starts.size, `the ${mode} marks do not start in one column`).toBe(1);
  }
  // Each column's marks start under its own heading (within one mark's width of where the
  // heading starts), and the with-search marks end before the other heading: swapped columns
  // would reverse which result belongs to which kind of question.
  const headAt: Record<string, number> = { with_search: heads[0]!.x, without_search: heads[2]!.x };
  for (const cell of cells.filter((x) => x.marks.length > 0)) {
    const start = Math.min(...cell.marks.map((b) => (b[0]! + b[2]!) / 2)) - headAt[cell.mode]!;
    expect(start, `the ${cell.mode} marks of ${cell.engine} do not start under their heading`).toBeGreaterThanOrEqual(0);
    expect(start, `the ${cell.mode} marks of ${cell.engine} start far from their heading`).toBeLessThanOrEqual(12);
    if (cell.mode === 'with_search') {
      expect(Math.max(...cell.marks.map((b) => b[2]!)), `the with_search marks of ${cell.engine} run into the next column`).toBeLessThan(headAt.without_search!);
    }
  }
  const all = cells.flatMap((x) => x.marks.map((b) => ({ box: b, who: `${x.engine} ${x.mode}` })));
  const clashes = all.flatMap((a, i) => all.slice(i + 1)
    .filter((b) => a.box[0]! < b.box[2]! && b.box[0]! < a.box[2]! && a.box[1]! < b.box[3]! && b.box[1]! < a.box[3]!)
    .map((b) => `${a.who} and ${b.who}`));
  expect(clashes, 'marks overlap').toEqual([]);

  // /why carries the same fact in one clause, after its figures.
  if (notRunSaid) {
    await page.goto('/why');
    await expect(page.locator('li', { hasText: 'AI assistants.' }), 'the summary on /why leaves out who was not run').toContainText(`${notRunSaid}.`);
  }
  // ... and points to the explanation while there is one.
  await page.goto('/why');
  const whyPoint = page.locator('li', { hasText: 'AI assistants.' });
  if (explainsZero) await expect(whyPoint, '/why does not point to the explanation').toContainText('The proof page says why the second number is zero.');
  else await expect(whyPoint, '/why points to an explanation that is not there').not.toContainText('says why the second number is zero');
});

// genai-wednesday.de launched on 27 March 2026; it was not relaunched (owner, 2026-10-09). The pages said
// "relaunched" until then, and that wording is one paste away from POSITIONING.md or an older note, so the
// pages that describe the site are checked for the word, in their text and in their descriptions.
test('proof — the pages about genai-wednesday.de say it launched, and none says it was relaunched', async ({ page }) => {
  const relaunch = /re-?launch/i;
  await page.goto('/proof');
  const launched = (await page.locator('#site time').first().textContent())!.trim();
  const siteSays = (await page.locator('#site p:has(time)').first().textContent())!.replace(/\s+/g, ' ');
  expect(siteSays, 'the section about the site does not say that the site launched on that date').toContain(`The site launched on ${launched}`);
  for (const path of ['/proof', '/why', '/more-proof']) {
    await page.goto(path);
    expect(await page.locator('body').textContent(), `${path} calls the launch a relaunch`).not.toMatch(relaunch);
    expect(await page.locator('meta[name="description"]').getAttribute('content'), `the description of ${path} calls the launch a relaunch`).not.toMatch(relaunch);
  }
  // /why says it in one line. The space before "launched" is what keeps "relaunched on" from matching.
  await page.goto('/why');
  const evidence = (await page.locator('#evidence p', { hasText: 'One site, measured' }).textContent())!.replace(/\s+/g, ' ');
  expect(evidence, '/why does not say that the site launched on that date').toContain(` launched on ${launched}`);
  // llms.txt is read by assistants; its line about this site is checked too.
  const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
  expect(llms.split('\n').filter((l) => l.includes('genai-wednesday.de')).join('\n'), 'public/llms.txt calls the launch a relaunch').not.toMatch(relaunch);
});

// Site-specific (not in the shipped suite): the words /proof uses for one assistant's totals from the AI check
// (src/data/ai-words.ts). The published file cannot pin them: on every day of it Perplexity's results count equals its
// naming count, so a rule that used one for the other would print the same cells. These cases separate the two. For an
// assistant in RESULTS_ONLY (the toolkit's geo_check.py has the same list) the tracker's "cited" is how often the site
// was among the sources it returned. That is independent of whether the answer names the site, so it can be
// higher, equal or lower than "named", and it is never worded as a citation. For the others the page words it as a
// citation, as the toolkit does (it calls the lists of Claude through OpenRouter and of the Google surfaces unverified),
// and it says "named and cited" only where the totals prove that the same answers did both: each total is all of the
// answers. Equal totals short of that could come from different answers (one only named, one only cited, one both
// also gives 2 and 2), so the two counts are stated apart.
test('proof — the words for a result: Perplexity counts the sources it returned, the others count citations', () => {
  expect(RESULTS_ONLY, 'RESULTS_ONLY in src/data/ai-words.ts is the toolkit\'s list (geo_check.py): Perplexity only. Change it when the toolkit does').toEqual(['perplexity']);
  type Counts = { answers: number; named: number; cited: number };
  const results: [string, Counts, string][] = [
    ['named, and among the sources every time', { answers: 6, named: 5, cited: 5 }, 'Named it in 5 of 6 answers. The site was among the sources it returned in 5 of 6 answers.'],
    ['among the sources, never named', { answers: 3, named: 0, cited: 2 }, 'Named it in 0 of 3 answers. The site was among the sources it returned in 2 of 3 answers.'],
    ['among the sources more often than named', { answers: 5, named: 2, cited: 4 }, 'Named it in 2 of 5 answers. The site was among the sources it returned in 4 of 5 answers.'],
    ['named more often than among the sources', { answers: 5, named: 4, cited: 1 }, 'Named it in 4 of 5 answers. The site was among the sources it returned in 1 of 5 answers.'],
    ['named, among none of the sources', { answers: 3, named: 2, cited: 0 }, 'Named it in 2 of 3 answers.'],
    ['one answer', { answers: 1, named: 1, cited: 1 }, 'Named it in 1 of 1 answer. The site was among the sources it returned in 1 of 1 answer.'],
  ];
  for (const [what, counts, said] of results) {
    expect(sentence({ engine: 'perplexity', ...counts }, 'Named'), `Perplexity, ${what}`).toBe(said);
    expect(sentence({ engine: 'perplexity', ...counts }, 'Named'), `Perplexity, ${what}: the sentence says cited`).not.toMatch(/cited/i);
  }
  expect(sentence({ engine: 'perplexity', answers: 3, named: 0, cited: 2 }, 'named'), 'the form after "On <day> it"')
    .toBe('named it in 0 of 3 answers. The site was among the sources it returned in 2 of 3 answers.');
  const others: [string, Counts, string][] = [
    ['every answer named and cited', { answers: 3, named: 3, cited: 3 }, 'Named and cited the site in 3 of 3 answers.'],
    ['one answer, named and cited', { answers: 1, named: 1, cited: 1 }, 'Named and cited the site in 1 of 1 answer.'],
    ['equal totals short of every answer', { answers: 6, named: 5, cited: 5 }, 'Named it in 5 of 6 answers. Cited the site in 5 of 6 answers.'],
    ['every answer named, cited in fewer', { answers: 3, named: 3, cited: 2 }, 'Named it in 3 of 3 answers. Cited the site in 2 of 3 answers.'],
    ['every answer cited, named in fewer', { answers: 3, named: 2, cited: 3 }, 'Named it in 2 of 3 answers. Cited the site in 3 of 3 answers.'],
    ['cited in fewer answers than named', { answers: 3, named: 2, cited: 1 }, 'Named it in 2 of 3 answers. Cited the site in 1 of 3 answers.'],
    ['cited in answers that do not name the site', { answers: 3, named: 1, cited: 2 }, 'Named it in 1 of 3 answers. Cited the site in 2 of 3 answers.'],
    ['cited, never named', { answers: 3, named: 0, cited: 2 }, 'Named it in 0 of 3 answers. Cited the site in 2 of 3 answers.'],
    ['named, never cited', { answers: 3, named: 2, cited: 0 }, 'Named it in 2 of 3 answers.'],
    ['neither named nor cited', { answers: 3, named: 0, cited: 0 }, 'Named it in 0 of 3 answers.'],
  ];
  for (const [what, counts, said] of others) expect(sentence({ engine: 'openai', ...counts }, 'Named'), `an assistant with citations, ${what}`).toBe(said);
  // The form after "On <day> it": the second sentence needs a subject of its own, the merged form needs none.
  expect(sentence({ engine: 'google-ai-mode', answers: 2, named: 1, cited: 1 }, 'named'), 'the form after "On <day> it", totals short of every answer')
    .toBe('named it in 1 of 2 answers. It cited the site in 1 of 2 answers.');
  expect(sentence({ engine: 'google-ai-mode', answers: 2, named: 2, cited: 2 }, 'named'), 'the form after "On <day> it", every answer')
    .toBe('named and cited the site in 2 of 2 answers.');
  // The edges: no answers, nothing cited in the form after "On <day> it", and the totals of several assistants, which
  // the page never builds and which cannot be worded (whether "cited" counts citations depends on the assistant).
  expect(sentence({ engine: 'openai', answers: 0, named: 0, cited: 0 }, 'Named'), 'no answers').toBe('Named it in 0 of 0 answers.');
  expect(sentence({ engine: 'openai', answers: 3, named: 2, cited: 0 }, 'named'), 'the form after "On <day> it", nothing cited').toBe('named it in 2 of 3 answers.');
  expect(sentence({ engine: 'perplexity', answers: 3, named: 2, cited: 0 }, 'named'), 'Perplexity, the form after "On <day> it", among none of the sources').toBe('named it in 2 of 3 answers.');
  expect(() => sentence({ engine: undefined, answers: 3, named: 1, cited: 2 }, 'Named'), 'the totals of several assistants').toThrow(/one assistant/);
  expect(() => sentence({ engine: 'openai', answers: 6, named: 1, cited: 7 }, 'Named'), 'cited above the answers').toThrow(/cannot be more than/);
  expect(() => sentence({ engine: 'openai', answers: 6, named: 7, cited: 1 }, 'Named'), 'named above the answers').toThrow(/cannot be more than/);
});

// Site-specific (not in the shipped suite): nothing on /proof or /established-sites calls Perplexity's count a citation,
// and /proof says what the file's column called cited holds. Said as a citation, the count would claim more than the
// check measures: through Perplexity's own API the check reads the list of search results and nothing in the text, and
// through OpenRouter it reads the list of sources and not the [n] marks in the text, so it cannot tell which sources the
// answer quotes. The pages say "the sources it returned" for both routes.
test('proof — Perplexity\'s count is the sources it returned, not citations, on /proof and on /established-sites', async ({ page }) => {
  await page.goto('/proof');
  const row = page.locator('#ai tbody tr').filter({ has: page.locator('th', { hasText: /^Perplexity/ }) });
  await expect(row, 'no Perplexity row in the table').toHaveCount(1);
  for (const cell of await row.locator('td').allTextContents()) expect(cell, 'a Perplexity cell says cited').not.toMatch(/cited/i);
  await expect(page.locator('#ai p.note').filter({ hasText: 'The counts behind the table' }), 'the page does not say what the cited column holds')
    .toContainText('cited counts the answers that listed the site among their sources, whether or not the answer names it. For Perplexity those sources are the ones it returned, and the check does not tell which of them the answer quotes.');
  await page.goto('/established-sites');
  const bullet = page.locator('li:not(:has(li))').filter({ hasText: 'Where an engine allows it' });   // the bullet itself, not the step around it
  await expect(bullet, 'the check is not described as counting the sources it returned for Perplexity').toContainText('among the sources it returned, not how often it was cited');
  await expect(bullet, 'the old wording is back').not.toContainText('sources cited in its text');
  await expect(page.locator('#success'), 'the page promises which sites the assistants cite, which the check cannot say for Perplexity').not.toContainText('which sites they cite');
});

// Colours per theme. Graphics must stand out from the card at 3:1 and text at 4.5:1 (WCAG
// 1.4.11 and 1.4.3). The checked elements are the ones that carry information; the
// gridlines are not among them.
const contrast = (a: string, b: string) => {
  const lum = (c: string) => {
    const [r, g, bl] = (c.match(/[\d.]+/g) || []).slice(0, 3).map((v) => {
      const s = Number(v) / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * bl!;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};
// A mark of a kind that the day's data does not have is not in the chart (there may be no failed
// call), so those entries are optional; the legend always shows all three kinds and is not.
const CHART_INK: [selector: string, property: 'fill' | 'stroke', minimum: number, what: string, optional?: true][] = [
  ['svg[data-chart="clicks"] .line', 'stroke', 3, 'the clicks line'],
  ['svg[data-chart="clicks"] .dot', 'fill', 3, 'a marker on the clicks line'],
  ['svg[data-chart="clicks"] .base', 'stroke', 3, 'the zero line'],
  ['svg[data-chart="clicks"] text', 'fill', 4.5, 'text in the clicks chart'],
  ['svg[data-chart="ai"] .named', 'fill', 3, 'a mark for an answer that named the site', true],
  ['svg[data-chart="ai"] .unnamed', 'stroke', 3, 'a mark for an answer that did not', true],
  ['svg[data-chart="ai"] .failed', 'stroke', 3, 'a mark for a failed call', true],
  ['svg[data-chart="ai"] text', 'fill', 4.5, 'text in the AI check chart'],
  ['.legend .named', 'fill', 3, 'the legend mark for a named answer'],
  ['.legend .unnamed', 'stroke', 3, 'the legend mark for an answer that did not'],
  ['.legend .failed', 'stroke', 3, 'the legend mark for a failed call'],
];
for (const theme of THEMES) {
  test(`a11y — the charts on /proof are readable [${theme}]`, async ({ page }) => {
    await page.addInitScript((t) => {
      try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
    }, theme);
    await page.goto('/proof');
    const { applied, seen } = await page.evaluate((specs) => {
      // Opacity does not inherit, so multiply it up the whole chain: a faded wrapper hides a
      // chart as surely as a transparent line.
      const faded = (el: Element | null) => { let product = 1; for (; el; el = el.parentElement) product *= Number(getComputedStyle(el).opacity); return product; };
      return {
        applied: document.documentElement.dataset.theme,
        seen: specs.map(([selector, property]) => [...document.querySelectorAll(selector)].map((el) => {
          const cs = getComputedStyle(el);
          const card = el.closest('figure');
          return {
            paint: cs[property],
            opacity: Number(property === 'fill' ? cs.fillOpacity : cs.strokeOpacity) * faded(el),
            shown: cs.display !== 'none' && cs.visibility === 'visible',
            card: card ? getComputedStyle(card).backgroundColor : '',
          };
        })),
      };
    }, CHART_INK);
    expect(applied, 'the requested theme was not applied').toBe(theme);
    seen.forEach((found, i) => {
      const [, , minimum, what, optional] = CHART_INK[i]!;
      if (optional && found.length === 0) return;
      expect(found.length, `nothing matches ${what}`).toBeGreaterThan(0);
      for (const el of found) {
        expect(el.shown && el.opacity === 1, `${what} is hidden or see-through`).toBe(true);
        expect(el.paint, `${what} has no colour of its own (${el.paint})`).toMatch(/^rgb\(/);
        expect(el.card, `${what} sits on a card with no opaque colour`).toMatch(/^rgb\(/);
        expect(contrast(el.paint, el.card), `${what} against the card (${theme})`).toBeGreaterThanOrEqual(minimum);
      }
    });
  });
}

// The chart text is set in the drawing's own units, so it shrinks with the screen. The aim is
// 11 px on a 360 px phone (about 10 px at 320 px, the width that WCAG 1.4.10 asks content to
// reflow to), and the page must not scroll sideways at either width.
for (const [width, floor] of [[360, 11], [320, 9.5]] as const) {
  test(`a11y — the charts on /proof fit a ${width} px phone and keep their text readable`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto('/proof');
    const phone = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      smallest: ['clicks', 'ai'].map((id) => {
        const svg = document.querySelector<SVGSVGElement>(`svg[data-chart="${id}"]`)!;
        const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
        return { id, px: Math.min(...[...svg.querySelectorAll('text')].map((t) => parseFloat(getComputedStyle(t).fontSize) * scale)) };
      }),
    }));
    expect(phone.overflow, `/proof scrolls sideways at ${width} px`).toBeLessThanOrEqual(0);
    for (const { id, px } of phone.smallest) {
      expect(px, `the ${id} chart's smallest text is ${px.toFixed(1)} px at ${width} px`).toBeGreaterThanOrEqual(floor);
    }
  });
}

// Site-specific (not in the shipped suite): the PageSpeed gauges on /proof (src/components/ScoreGauges.astro)
// and the pages that quote the same runs. The values are written by hand, not imported from src/data/proof.ts:
// a new run must change them too, so no number on these pages changes without a person looking at it.
// The run: docs/evidence/2026-11-19-psi-three-sites-mobile.md.
const GAUGES = [
  { value: '100', label: 'Performance' },
  { value: '100', label: 'Accessibility' },
  { value: '100', label: 'Best practices' },
  { value: '100', label: 'SEO' },
  { value: '3/3', label: 'Agentic Browsing' },
];

test('proof — the gauges show the run, and the paragraph under them says which run it was', async ({ page }) => {
  await page.goto('/proof');
  await expect(page.locator('#speed h2')).toHaveText('Speed and search basics');
  const gauges = page.locator('#speed .gauge');
  await expect(gauges).toHaveCount(GAUGES.length);
  const shown = await gauges.evaluateAll((els) =>
    els.map((el) => ({ value: el.querySelector('.num')?.textContent?.trim() ?? '', label: el.querySelector('.label')?.textContent?.trim() ?? '' })),
  );
  expect(shown).toEqual(GAUGES);
  const paragraph = page.locator('#speed p');
  await expect(paragraph).toHaveCount(1);
  await expect(paragraph).toBeVisible();
  await expect(paragraph).toHaveText(
    "Google's PageSpeed Insights, on a simulated phone, for the home page: one run on 19 November 2026, with Lighthouse 13.6.0. " +
    'Scores run from 0 to 100 and vary a little from run to run. Agentic Browsing is an experimental Lighthouse category: ' +
    'it checks how well a page is built for AI agents to use, and shows how many of its checks pass instead of a score out of 100. Re-run the test.',
    { useInnerText: true },
  );
  await expect(paragraph.locator('time')).toHaveAttribute('datetime', '2026-11-19');
  await expect(paragraph.locator('a')).toHaveAttribute('href', 'https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fgenai-wednesday.de%2F&form_factor=mobile');
});

test('a11y — each ring on /proof draws its value as a share of the circle, with a visible stroke', async ({ page }) => {
  await page.goto('/proof');
  const arcs = await page.locator('#speed .gauge .arc').evaluateAll((els) =>
    els.map((el) => ({ r: Number(el.getAttribute('r')), raw: getComputedStyle(el).strokeDasharray, dash: getComputedStyle(el).strokeDasharray.split(/[ ,]+/).map(parseFloat), width: parseFloat(getComputedStyle(el).strokeWidth) })),
  );
  expect(arcs).toHaveLength(4);
  arcs.forEach((arc, i) => {
    const whole = 2 * Math.PI * arc.r;
    // Pixels only: a percentage would pass the number checks below and mean something else.
    expect(arc.raw, `${GAUGES[i]!.label}: the dash array is two lengths in px`).toMatch(/^[\d.]+px, [\d.]+px$/);
    const [drawn, total] = arc.dash;
    expect(total!.toFixed(1), `${GAUGES[i]!.label}: the second number is the whole circle`).toBe(whole.toFixed(1));
    // Values 100 today, so the ring is full; the share is worked out from the hand-written value, not read from the page.
    expect(drawn!.toFixed(1), `${GAUGES[i]!.label}: the first number is the value's share`).toBe(((whole * Number(GAUGES[i]!.value)) / 100).toFixed(1));
    expect(arc.width, `${GAUGES[i]!.label}: stroke width`).toBeGreaterThan(0);
  });
});

test('a11y — each gauge on /proof is read as its value and then its label, and the ring is not announced', async ({ page }) => {
  await page.goto('/proof');
  const gauges = page.locator('#speed .gauge');
  for (let i = 0; i < GAUGES.length; i++) {
    // The whole snapshot: an exposed ring, a hidden value, or a name that overrides the text each change it
    // (probe, five cases: docs/evidence/2026-11-19-aria-snapshot-probe.txt). Not a screen-reader test.
    expect(await gauges.nth(i).ariaSnapshot()).toBe(`- figure: ${GAUGES[i]!.value} ${GAUGES[i]!.label}`);
  }
});

// Axe cannot read a background that holds an inline SVG, so it leaves the four numbers over the rings undecided:
// those are measured here from the painted colours (4.5:1). The rings are checked against the page (3:1, WCAG 1.4.11).
const BAND_TOKEN = { good: '--pass', mid: '--warn', bad: '--fail' } as const;
for (const theme of THEMES) {
  test(`a11y — the gauges on /proof are readable [${theme}]`, async ({ page }) => {
    await page.addInitScript((t) => {
      try { localStorage.setItem('theme', t); } catch (e) { /* ignore */ }
    }, theme);
    await page.goto('/proof');
    expect(await page.evaluate(() => document.documentElement.dataset.theme), 'the requested theme was not applied').toBe(theme);

    const axe = await new AxeBuilder({ page }).include('#speed .gauges').withRules(['color-contrast']).analyze();
    expect(axe.violations.map((v) => v.id), `colour contrast of the gauges' text (${theme})`).toEqual([]);
    // Undecided text must be exactly the four numbers over a ring: anything else axe cannot decide fails here.
    // If a later axe decides those too, this fails: edit the count, do not loosen it.
    const undecided = axe.incomplete.flatMap((rule) => rule.nodes.map((node) => `${rule.id}/${[...node.any, ...node.all, ...node.none].map((c) => c.data?.messageKey).join(',')}: ${node.html}`));
    expect(undecided.length, `axe left something undecided besides the numbers over the rings (${theme}): ${undecided.join(' | ')}`).toBe(4);
    for (const found of undecided) expect(found, 'axe left something undecided besides a number').toMatch(/^color-contrast\/imgNode: <span class="num"/);

    const painted = await page.evaluate((tokens) => {
      const transparent = (c: string) => c === 'transparent' || /^rgba\(.*,\s*0\)$/.test(c);
      // Opacity does not inherit, so multiply it up the whole chain.
      const faded = (el: Element | null) => { let product = 1; for (; el; el = el.parentElement) product *= Number(getComputedStyle(el).opacity); return product; };
      const colourOf = (token: string) => {
        const probe = document.createElement('span');
        probe.style.color = `var(${token})`;
        document.body.append(probe);
        const colour = getComputedStyle(probe).color;
        probe.remove();
        return colour;
      };
      // The first element, from `from` up, with a background colour: what the ink is painted on. Any image or gradient
      // on the way would make that colour not the painted one.
      const paintedOn = (from: Element | null) => {
        let images = 0;
        for (let el = from; el; el = el.parentElement) {
          const style = getComputedStyle(el);
          if (style.backgroundImage !== 'none') images++;
          if (!transparent(style.backgroundColor)) return { behind: style.backgroundColor, images };
        }
        return { behind: '', images };
      };
      const numbers = [...document.querySelectorAll('#speed .gauge .ring > .num')].map((num) => ({
        ink: getComputedStyle(num).color, opacity: faded(num), ...paintedOn(num),
      }));
      const rings = [...document.querySelectorAll('#speed .gauge .arc')].map((arc) => {
        const cs = getComputedStyle(arc);
        const gauge = arc.closest('.gauge')!;
        const band = (['good', 'mid', 'bad'] as const).find((b) => gauge.classList.contains(b))!;
        const { behind, images } = paintedOn(arc.closest('svg'));
        // Every shape of the ring: nothing painted may sit under the number.
        const fills = [...gauge.querySelectorAll('svg circle, svg path')].map((shape) => {
          const shapeStyle = getComputedStyle(shape);
          return shapeStyle.fill === 'none' || Number(shapeStyle.fillOpacity) === 0 ? 'none' : shapeStyle.fill;
        });
        return {
          band, shown: arc.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && arc.closest('svg')!.getBoundingClientRect().width > 0,
          opacity: Number(cs.strokeOpacity) * faded(arc), fills,
          stroke: cs.stroke, expected: band ? colourOf(tokens[band]) : '', behind, images,
        };
      });
      return { rings, numbers };
    }, BAND_TOKEN);
    expect(painted.numbers).toHaveLength(4);
    for (const num of painted.numbers) {
      expect(num.ink, 'a number over a ring has a see-through colour').toMatch(/^rgb\(/);
      expect(num.opacity, 'a number over a ring is faded').toBe(1);
      expect(num.behind, 'a number over a ring sits on no opaque background colour').toMatch(/^rgb\(/);
      expect(num.images, 'an image or gradient sits behind a number').toBe(0);
      expect(contrast(num.ink, num.behind), `a number over a ring against the page (${theme})`).toBeGreaterThanOrEqual(4.5);
    }
    expect(painted.rings).toHaveLength(4);
    for (const arc of painted.rings) {
      expect(arc.shown && arc.opacity === 1, 'a ring is hidden or see-through').toBe(true);
      expect(arc.fills.length, 'a ring has no shapes to check').toBeGreaterThan(1);
      expect(arc.fills.every((fill) => fill === 'none'), `a ring has a painted fill (${arc.fills.join(', ')}): the number inside it would sit on it`).toBe(true);
      expect(arc.stroke, 'a ring has no colour of its own').toMatch(/^rgb\(/);
      expect(arc.stroke, `a ring is not the colour of the ${arc.band} band`).toBe(arc.expected);
      expect(arc.behind, 'the ring sits on no opaque background colour').toMatch(/^rgb\(/);
      expect(arc.images, 'an image or gradient sits behind a ring').toBe(0);
      expect(contrast(arc.stroke, arc.behind), `a ring against the page (${theme})`).toBeGreaterThanOrEqual(3);
    }
  });
}

test('a11y — the gauges on /proof wrap on a 375 px phone and the page does not scroll sideways', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/proof');
  const gauges = page.locator('#speed .gauge');
  await gauges.first().scrollIntoViewIfNeeded();
  const tops = new Set<number>();
  for (let i = 0; i < GAUGES.length; i++) {
    const box = (await gauges.nth(i).boundingBox())!;
    tops.add(Math.round(box.y));
    expect(box.x, `${GAUGES[i]!.label}: left edge`).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width, `${GAUGES[i]!.label}: right edge`).toBeLessThanOrEqual(375);
  }
  expect(tops.size, 'rows of gauges').toBeGreaterThan(1);
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});

// The pages that read PROOF type no figure, so a new run moves them all. The figures and the date are written by hand here, as above.
test('proof — /more-proof shows the three sites of the 19 November run, each with four 100s', async ({ page }) => {
  await page.goto('/more-proof');
  const heading = page.locator('#speed h2');
  await expect(heading).toHaveText('Speed and technical SEO, measured on 19 November 2026', { useInnerText: true });
  await expect(heading.locator('time')).toHaveAttribute('datetime', '2026-11-19');
  const cards = page.locator('#speed .proof-grid > li');
  await expect(cards).toHaveCount(3);
  await expect(cards.locator('h3')).toHaveText(['genai-wednesday.de', 'm-squad.com', 'apreet.com']);
  for (let i = 0; i < 3; i++) await expect(cards.nth(i).locator('dd')).toHaveText(['100', '100', '100', '100']);
});

test('proof — /why, /about, the home page and /from-wordpress quote the 19 November run', async ({ page }) => {
  // Each sentence is found by its text, asserted visible, and read as rendered (innerText), since the sources break lines inside them.
  const quoted = async (path: string, text: string, dated = false) => {
    await page.goto(path);
    const found = page.getByText(text);
    await expect(found, `${path} no longer says "${text}"`).toHaveCount(1);
    await expect(found).toBeVisible();
    await expect(found).toContainText(text, { useInnerText: true });
    if (dated) await expect(found.locator('time').first()).toHaveAttribute('datetime', '2026-11-19');
  };
  await quoted('/why', 'Speed and search basics. PageSpeed Insights on a simulated phone, 19 November 2026: 100, 100, 100 and 100 out of 100 for performance, accessibility, best practices and SEO.');
  await quoted('/about', 'Each scored 100 out of 100 in all four categories', true);
  await quoted('/', "100 out of 100 across the four categories of Google's PageSpeed Insights, for three sites on 19 November 2026", true);
  await quoted('/from-wordpress', 'The three sites measured on 19 November 2026 scored 100 for performance on mobile');
});

// Site-specific (not in the shipped suite): the picture on /what-it-runs-on is HTML and CSS, not a drawing, so there is no text scaling to
// measure. What can break is the layout: the three places must sit side by side on a desktop and
// one under the other on a phone, and no box may push the page sideways at 360 or 320 px.
test('a11y — the picture on /what-it-runs-on shows three places side by side on a desktop and one under the other on a phone', async ({ page }) => {
  const tops = () => page.$$eval('[data-place]', (els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/what-it-runs-on');
  const wide = await tops();
  expect(wide, 'the picture must have three places').toHaveLength(3);
  expect(new Set(wide).size, `the places are not in one row on a desktop (tops ${wide})`).toBe(1);
  await page.setViewportSize({ width: 360, height: 740 });
  const phone = await tops();
  expect(phone[0] < phone[1] && phone[1] < phone[2], `the places do not stack on a phone (tops ${phone})`).toBe(true);
});
// The picture says what each place is made of: every place lists at least three entries, and the
// box for the visitors' browsers sits below the three places, across the full width, on a desktop.
test('a11y — each place in the /what-it-runs-on picture lists what it is made of, and the visitors sit below them', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/what-it-runs-on');
  const counts = await page.$$eval('[data-place]', (els) =>
    els.map((el) => [...el.querySelectorAll('.made li')].filter((li) => (li.textContent ?? '').trim() !== '').length));
  expect(counts.length, 'the picture must have three places').toBe(3);
  for (const n of counts) expect(n, `a place lists ${n} entries (counts ${counts})`).toBeGreaterThanOrEqual(3);
  const box = await page.evaluate(() => {
    const places = [...document.querySelectorAll('[data-place]')].map((el) => el.getBoundingClientRect());
    const v = document.querySelector('.visitors')!.getBoundingClientRect();
    return { belowAll: places.every((p) => v.top >= p.bottom), spans: v.left <= places[0].left + 1 && v.right >= places[2].right - 1 };
  });
  expect(box.belowAll, 'the visitors box must sit below all three places').toBe(true);
  expect(box.spans, 'the visitors box must span the width of the three places').toBe(true);
});
// The analytics section holds two real dashboards. A screenshot alone cannot be read aloud or searched, and
// a number without its site and period proves nothing, so each caption states the site, the period and the
// figure as text. The section sits above Keystatic, as the owner asked, and the two dashboards sit side by
// side on a desktop and one under the other on a phone.
test('a11y — /what-it-runs-on: analytics sits above Keystatic, and each dashboard is captioned with its site, period and figure', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/what-it-runs-on');
  const before = await page.evaluate(() => {
    const a = document.getElementById('analytics'), k = document.getElementById('keystatic');
    return !!a && !!k && !!(a.compareDocumentPosition(k) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(before, '#analytics must come before #keystatic').toBe(true);
  const figs = () => page.$$eval('#analytics figure', (els) => els.map((f) => ({
    caption: f.querySelector('figcaption')?.textContent ?? '',
    top: Math.round(f.getBoundingClientRect().top),
  })));
  const wide = await figs();
  expect(wide, 'the analytics section must show two dashboards').toHaveLength(2);
  // A caption over a missing picture is a page that claims a dashboard it does not show: each figure holds one
  // image that loads (the images are lazy, so scroll to them first).
  await page.locator('#analytics figure').last().scrollIntoViewIfNeeded();
  await expect.poll(
    () => page.$$eval('#analytics figure', (els) => els.map((f) => {
      const imgs = f.querySelectorAll('img');
      return imgs.length === 1 && (imgs[0] as HTMLImageElement).naturalWidth > 0;
    })),
    { message: 'each analytics figure must hold one image that loads' },
  ).toEqual([true, true]);
  for (const f of wide) {
    expect(f.caption, `a dashboard caption names no site (${f.caption})`).toMatch(/[a-z0-9-]+\.(de|com)/);
    expect(f.caption, `a dashboard caption gives no period (${f.caption})`).toMatch(/\b\d+ days\b/);
    expect(f.caption, `a dashboard caption gives no visitor figure (${f.caption})`).toMatch(/[\d.,]+k? unique visitors/i);
  }
  expect(wide[0].top, 'the dashboards are not side by side on a desktop').toBe(wide[1].top);
  await page.setViewportSize({ width: 360, height: 740 });
  const phone = await figs();
  expect(phone[0].top < phone[1].top, 'the dashboards do not stack on a phone').toBe(true);
});
// "No cookie banner*" is Plausible's own position, not a finding of any court or authority, and the owner chose a
// closing line with an asterisk over a claim in the heading. So: the heading stays free of the claim, the line
// is followed by its footnote, and the footnote names whose position it is and the two authorities that
// give no blanket answer (EDPB Guidelines 2/2023 and the German DSK guidance).
test('a11y — /what-it-runs-on: the "No cookie banner*" line is followed by its footnote and the heading stays neutral', async ({ page }) => {
  await page.goto('/what-it-runs-on');
  const s = await page.evaluate(() => {
    const sec = document.getElementById('analytics')!;
    const line = [...sec.querySelectorAll('strong')].find((e) => /no cookie banner\*/i.test(e.textContent ?? ''));
    const note = sec.querySelector('.footnote');
    return {
      heading: sec.querySelector('h2')?.textContent ?? '',
      hasLine: !!line,
      noteText: note?.textContent?.trim() ?? '',
      noteAfterLine: !!line && !!note && !!(line.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING),
      // The claim and its caveat stay together: the footnote is the very next element and closes the section.
      noteAdjacent: !!line && !!note && line.closest('p')?.nextElementSibling === note && sec.lastElementChild === note,
    };
  });
  expect(s.heading, 'the analytics heading must not carry the cookie-banner claim').not.toMatch(/cookie|banner/i);
  expect(s.hasLine, 'the analytics section must end with the "No cookie banner*" line').toBe(true);
  expect(s.noteAfterLine, 'the footnote must follow the "No cookie banner*" line').toBe(true);
  expect(s.noteAdjacent, 'the footnote must come right after the "No cookie banner*" line and be the last element of the section').toBe(true);
  expect(s.noteText, 'the footnote must start with the asterisk').toMatch(/^\*/);
  expect(s.noteText, 'the footnote must say whose position it is').toMatch(/Plausible's own position/);
  expect(s.noteText, 'the footnote must name the EDPB guidelines').toMatch(/EDPB Guidelines 2\/2023/);
  expect(s.noteText, 'the footnote must name the German authorities').toMatch(/Germany's data protection authorities/);
  expect(s.noteText, 'the footnote must name the Baden-Württemberg authority and its conditions').toMatch(/Baden-Württemberg[\s\S]*fully anonymised[\s\S]*not\s+anonymisation/);
  expect(s.noteText, 'the footnote must name the two German court rulings').toMatch(/OLG Frankfurt[\s\S]*OLG Dresden/);
  expect(s.noteText, 'the footnote must say what it does not know about courts').toMatch(/knows of no ruling on analytics without cookies/);
  // A visitor figure from Plausible is a count of visitor-days, not of distinct people; the page says so.
  await expect(page.locator('#analytics')).toContainText('a person who returns on another day counts again');
  // The plain option stays on the page: Plausible left off, with Cloudflare's own counts still there and what a site without a banner still needs.
  await expect(page.locator('#analytics')).toContainText('leave Plausible off and add nothing');
  await expect(page.locator('#analytics')).toContainText('processing contract with Cloudflare');
});
// /checks must not say that nothing on the server stops a failed publish: the repository's rulesets require a pull
// request and passing checks for main (read from GitHub on 23 October 2026), and the page names what is still
// not gated, the push to production. The old sentence was a flat claim that part of the live rules contradicted.
test('a11y — /checks says the server refusal depends on a branch rule, and what stays ungated', async ({ page }) => {
  await page.goto('/checks');
  const aside = (await page.locator('#when .aside').textContent()) ?? '';
  const text = aside.replace(/\s+/g, ' ');
  expect(text, 'the limits paragraph must not claim that nothing on the server stops a failed publish').not.toMatch(/nothing on the server stops/i);
  expect(text, 'the limits paragraph must say the refusal depends on a branch rule the owner switches on').toMatch(/depends on a branch rule/);
  expect(text, 'the limits paragraph must name the push to production as ungated').toMatch(/publishes to production is not gated/);
});
for (const width of [360, 320] as const) {
  test(`a11y — /what-it-runs-on fits a ${width} px phone without scrolling sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto('/what-it-runs-on');
    // The copy has no word long enough to push the page sideways, so put one in a box. The page stays
    // inside the screen while either overflow-wrap: anywhere (on the box) or minmax(0, 1fr) (on the
    // column) is in place; this fails only when both are gone.
    await page.evaluate(() => { document.querySelector('[data-place] p')!.textContent += ' ' + 'x'.repeat(60); });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `/what-it-runs-on scrolls sideways at ${width} px with a 60-character word in a box`).toBeLessThanOrEqual(0);
  });
}

// Text in a drawing is cut off at the edge of its box, and a visitor's font can be wider than
// the one the layout was drawn in. So set the chart text in Verdana (macOS and Windows) or
// DejaVu Sans (Linux), the widest common system fonts, and check that no text or mark leaves
// the drawing and no two texts touch. Verdana is about as wide as a sans-serif system font gets;
// a wider one is not tried. (Letter-spacing on top of the machine's own font was
// tried first and gave a different test on each machine: this one failed on the Linux CI
// image, whose default font is already wide.) A longer series of months fails here first:
// see MAX_MONTH_LABELS in ClicksChart.astro.
test('a11y — text in the /proof charts stays inside its drawing and clear of other text', async ({ page }) => {
  await page.goto('/proof');
  await expect(page.locator('svg[data-chart]'), 'the charts are missing').toHaveCount(2);
  await page.addStyleTag({ content: 'svg[data-chart] text { font-family: Verdana, "DejaVu Sans", sans-serif !important; }' });
  // The test proves nothing in a font as narrow as the one the layout was drawn in. At 17 px
  // "Google AI Overview" takes 149 units in the system font of macOS (the font in global.css
  // there) and about 1.13 times that in Verdana; DejaVu Sans on the Linux CI image passes this
  // bar too. If the font stack in global.css changes, measure the label again and update 149.
  const widest = await page.evaluate(() => [...document.querySelectorAll<SVGTextElement>('svg[data-chart="ai"] text.label')]
    .find((t) => t.textContent?.trim() === 'Google AI Overview')?.getBBox().width ?? 0);
  expect(widest, 'no font wider than the design font took effect: install Verdana or DejaVu Sans').toBeGreaterThan(149 * 1.05);
  const problems = await page.evaluate(() => [...document.querySelectorAll<SVGSVGElement>('svg[data-chart]')].flatMap((svg) => {
    const { width, height } = svg.viewBox.baseVal;
    const name = (el: Element) => `${svg.dataset.chart}: "${el.textContent?.trim() || el.getAttribute('data-mark') || el.tagName}"`;
    // A mark is measured with its stroke (and round caps), as in the AI chart test; text as it is.
    const grow = (el: SVGGraphicsElement) => {
      const b = el.getBBox();
      const cs = getComputedStyle(el);
      const half = el.tagName === 'text' || cs.stroke === 'none' ? 0 : parseFloat(cs.strokeWidth) / 2;
      return { x: b.x - half, y: b.y - half, width: b.width + 2 * half, height: b.height + 2 * half };
    };
    const boxes = [...svg.querySelectorAll<SVGGraphicsElement>('text, circle, path')].map((el) => ({ el, b: grow(el) }));
    const outside = boxes.filter(({ b }) => b.x < 0 || b.y < 0 || b.x + b.width > width || b.y + b.height > height)
      .map(({ el, b }) => `${name(el)} spans ${Math.round(b.x)} to ${Math.round(b.x + b.width)} of ${width}`);
    // A text box is taller than its letters (it includes the line spacing), so two boxes
    // may share a few units without the letters touching.
    const overlap = (a0: number, a1: number, b0: number, b1: number) => Math.min(a1, b1) - Math.max(a0, b0);
    const texts = boxes.filter(({ el }) => el.tagName === 'text');
    const touching = texts.flatMap(({ el, b }, i) => texts.slice(i + 1)
      .filter(({ b: o }) => overlap(b.x, b.x + b.width, o.x, o.x + o.width) > 0 && overlap(b.y, b.y + b.height, o.y, o.y + o.height) > 4)
      .map(({ el: other }) => `${name(el)} touches ${name(other)}`));
    // A word or a name must not run into a mark either: the dots on the clicks line and the marks
    // of the AI chart. A mark has to overlap by half its own height at most (a dash is 2.4 units high).
    const marks = boxes.filter(({ el }) => el.hasAttribute('data-mark') || el.hasAttribute('data-marker'));
    const crossing = texts.flatMap(({ el, b }) => marks
      .filter(({ b: o }) => overlap(b.x, b.x + b.width, o.x, o.x + o.width) > 0 && overlap(b.y, b.y + b.height, o.y, o.y + o.height) > Math.min(4, o.height / 2))
      .map(({ el: mark }) => `${name(el)} crosses a ${mark.getAttribute('data-mark') ?? mark.getAttribute('data-marker')} mark`));
    return [...outside, ...touching, ...crossing];
  }));
  expect(problems, 'a chart has text that is cut off or runs into other text').toEqual([]);
});

// Site-specific (not in the shipped suite): /skills states how many skills there are, and says which toolkit release its
// list describes and which skills were added since (src/data/skills.ts: RELEASE, ADDED_SINCE, AS_OF). The page counts
// the list it is given, so a skill whose stage is not on the page would be counted in the lead and in the description
// and shown nowhere; and a list that goes past its release without saying so would claim a release it does not match.
test('skills — the catalogue lists every skill it counts and says what it is as of', async ({ page }) => {
  await page.goto('/skills');
  await expect(page.locator('main'), `the lead does not say there are ${SKILLS.length} skills`).toContainText(`Croftweaver is ${SKILLS.length} website skills`);
  await expect(page.locator('meta[name="description"]'), 'the description does not say how many skills there are')
    .toHaveAttribute('content', new RegExp(`^The ${SKILLS.length} website skills`));
  const shown = await page.locator('#build dt, #verify dt, #launch dt, #grow dt').evaluateAll((els) => els.map((e) => e.querySelector('code')?.textContent));
  expect(shown.sort(), 'the skills the page lists are not the skills it counts').toEqual(SKILLS.map((s) => s.name).sort());
  const asOf = ADDED_SINCE.length === 0
    ? `As of toolkit release ${RELEASE.version}, ${RELEASE.label}.`
    : `As of ${AS_OF.label}: toolkit release ${RELEASE.version} (${RELEASE.label}) and ${ADDED_SINCE.length} ${ADDED_SINCE.length === 1 ? 'skill' : 'skills'} added since, ${list([...ADDED_SINCE])}.`;
  await expect(page.locator('p.note').first(), 'the page does not say which release the list describes and what was added since')
    .toHaveText(asOf);
});

// Site-specific (not in the shipped suite): section 3 of /privacy says how long the analytics records are kept
// (24 months, the owner's decision of 2026-10-12; the table TTL on the instance was applied by the owner on 2026-10-12 at 15:21 CEST). The CI placeholder grep
// only notices a missing slot, so without this a later edit that weakens or drops the period passes every check.
test('privacy — section 3 says the analytics records are deleted after 24 months', async ({ page }) => {
  await page.goto('/privacy');
  const text = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  const from = text.indexOf('3. Cookies and analytics'), to = text.indexOf('4. Contact by email or phone');
  expect(from, 'the section 3 heading').toBeGreaterThan(-1);
  expect(to, 'the section 4 heading, after section 3').toBeGreaterThan(from);
  expect(text.slice(from, to), 'section 3 lost the retention sentence').toContain(
    'The individual events and session records are deleted from the measurement server after 24 months.');
});

// Site-specific (not in the shipped suite): the two sentences added on 2026-10-13. The tool continues a visit that is
// still going across the daily replacement of the value (checked in Plausible v3.2.1), and the nightly backup keeps
// copies for 30 days (the box script, read 2026-10-13). Each sentence is a promise; a later edit must be on purpose.
test('privacy — section 3 says an open visit continues as the same visit and how long backup copies are kept', async ({ page }) => {
  await page.goto('/privacy');
  const text = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  const from = text.indexOf('3. Cookies and analytics'), to = text.indexOf('4. Contact by email or phone');
  expect(from, 'the section 3 heading').toBeGreaterThan(-1);
  expect(to, 'the section 4 heading, after section 3').toBeGreaterThan(from);
  const s3 = text.slice(from, to);
  expect(s3, 'section 3 lost the open-visit sentence').toContain(
    'it can no longer recognise that browser; only a visit that is still going at that moment (one with activity in about the last 30 minutes) continues as the same visit.');
  expect(s3, 'section 3 lost the backup sentence').toContain(
    'Encrypted backup copies of this data are stored at Cloudflare and kept for about 30 days, so a deleted record can remain in a backup for about 30 days longer.');
  expect(s3, 'the backup sentence lost the line about the daily value').toContain(
    'A backup copy also holds the earlier values that were replaced every 24 hours: those of the last days or weeks, and possibly older ones.');
});

// Site-specific (not in the shipped suite): the privacy page says it in plain words, with no article
// numbers, statutes or law names (owner, 2026-10-12: like m-squad.com/privacy). The sources for the
// analytics position stay in the page's source comment, which is not rendered.
test('privacy — the page cites no articles, statutes or law names', async ({ page }) => {
  await page.goto('/privacy');
  const text = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
  // Article numbers (Art. 6, art 6, Articles 15-21), the section sign, law names and their long forms, and statute numbers.
  const cited = text.match(/\bArt(?:icles?|s?\.?)\s*\d+|§|\bGDPR\b|General Data Protection Regulation|\bDSGVO\b|Datenschutz-?Grundverordnung|\bTDDDG\b|\bTTDSG\b|\bBDSG\b|\bBayDSG\b|\bePrivacy\b|\b2016\s*\/\s*679\b/gi);
  expect(cited, `/privacy cites ${JSON.stringify(cited)}: say it in words`).toBeNull();
});


// The roadmap says when it was last read through and against which release. Both are typed by hand in
// roadmap.astro (REVIEWED), apart from RELEASE, so a release update does not change what the line claims.
// The line must exist, its date must be a real day that the label spells out, and it may not be in the future.
test('roadmap — says which release and day it was last read through against', async ({ page }) => {
  await page.goto('/roadmap');
  const line = page.locator('#reviewed');
  await expect(line, 'the roadmap does not say when it was last read through').toHaveCount(1);
  const text = (await line.textContent())!.replace(/\s+/g, ' ').trim();
  const iso = (await line.locator('time').getAttribute('datetime'))!;
  expect(iso, 'the review date is not a day').toMatch(/^\d{4}-\d{2}-\d{2}$/);
  const day = new Date(`${iso}T00:00:00Z`);
  expect(Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== iso, `${iso} is not a day that exists`).toBe(false);
  const label = day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const named = text.match(/^Read through against release (\d+(?:\.\d+)+) on /);
  expect(named, `the review line is not worded as expected: "${text}"`).not.toBeNull();
  expect(text, 'the label and the datetime of the review line disagree').toBe(`Read through against release ${named![1]} on ${label}.`);
  expect(iso <= new Date().toISOString().slice(0, 10), 'the review date is in the future').toBe(true);
  // The release it names may be older than RELEASE, never newer.
  // Every component counts, missing ones as 0: 0.32.1 is newer than 0.32.
  const toNum = (v: string) => v.split('.').map(Number);
  const newer = (x: number[], y: number[]) => {
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const d = (x[i] ?? 0) - (y[i] ?? 0);
      if (d !== 0) return d > 0;
    }
    return false;
  };
  expect(newer(toNum(named![1]), toNum(RELEASE.version)), 'the roadmap names a release newer than the current one').toBe(false);
  // "No dates" would contradict the line.
  expect(await page.locator('body').textContent(), 'the roadmap still says it has no dates').not.toMatch(/no dates/i);
  expect(await page.locator('meta[name="description"]').getAttribute('content')).toContain('No delivery dates');
});

// The case study's figures come only from its three sources (owner, 2026-10-21): the two files written by
// scripts/export-own-site.py and the log in src/data/case-study.ts; the hero's screenshot is separate
// evidence, tested below. This reads the files itself, not
// through the page's data module, so a slip in that module's sums shows up here.
test('case study — the figures from the two data files equal those files', async ({ page }) => {
  const csv = (name: string) => readFileSync(new URL(`../public/data/${name}`, import.meta.url), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const gsc = csv('croftweaver-com-search-console.csv');
  const ai = csv('croftweaver-com-ai-check.csv');
  await page.goto('/case-study');
  // Google, day by day, and the two totals in the sentence above the table.
  const rows = page.locator('#search tbody tr');
  await expect(rows, 'one table row per day in the Search Console file').toHaveCount(gsc.length);
  for (const [i, [date, clicks, impressions]] of gsc.entries()) {
    const row = rows.nth(i);
    await expect(row.locator('time')).toHaveAttribute('datetime', date!);
    await expect(row.locator('td').nth(0)).toHaveText(clicks!);
    await expect(row.locator('td').nth(1)).toHaveText(impressions!);
  }
  const sum = (col: number) => gsc.reduce((n, r) => n + Number(r[col]), 0);
  const searchText = (await page.locator('#search p').first().textContent())!.replace(/\s+/g, ' ');
  expect(searchText).toContain(`appeared ${sum(2)} ${sum(2) === 1 ? 'time' : 'times'}`);
  await expect(page.locator('#search p').first().locator('time').first()).toHaveAttribute('datetime', gsc[0]![0]!);
  await expect(page.locator('#search p').first().locator('time').last()).toHaveAttribute('datetime', gsc[gsc.length - 1]![0]!);
  expect(searchText).toContain(`clicked ${sum(1)} ${sum(1) === 1 ? 'time' : 'times'}`);
  // The AI check: per day, named / answers with search, sources / answers, named / answers without.
  // Columns: 0 date, 2 mode, 10 answers, 11 named, 12 sources_listed.
  const days = [...new Set(ai.map((r) => r[0]!))].sort();
  const aiRows = page.locator('#ai tbody tr');
  await expect(aiRows, 'one table row per day of the AI check').toHaveCount(days.length);
  for (const [i, day] of days.entries()) {
    const total = (mode: string, col: number) => ai.filter((r) => r[0] === day && r[2] === mode).reduce((n, r) => n + Number(r[col]), 0);
    await expect(aiRows.nth(i).locator('time')).toHaveAttribute('datetime', day);
    const cells = aiRows.nth(i).locator('td');
    await expect(cells.nth(0)).toHaveText(`${total('with_search', 11)} of ${total('with_search', 10)}`);
    await expect(cells.nth(1)).toHaveText(`${total('with_search', 12)} of ${total('with_search', 10)}`);
    await expect(cells.nth(2)).toHaveText(`${total('without_search', 11)} of ${total('without_search', 10)}`);
  }
  // The sentence above the table gives the latest day's totals.
  const last = days[days.length - 1]!;
  const t = (mode: string, col: number) => ai.filter((r) => r[0] === last && r[2] === mode).reduce((n, r) => n + Number(r[col]), 0);
  const aiText = (await page.locator('#ai p').first().textContent())!.replace(/\s+/g, ' ');
  await expect(page.locator('#ai p').first().locator('time')).toHaveAttribute('datetime', last);
  const engines = new Set(ai.filter((r) => r[0] === last && r[2] === 'with_search').map((r) => r[1])).size;
  expect(aiText).toContain(`${t('with_search', 11)} of ${t('with_search', 10)} answers from ${engines} ${engines === 1 ? 'assistant' : 'assistants'}`);
  expect(aiText).toContain(`returned in ${t('with_search', 12)} of ${t('with_search', 10)}`);
  expect(aiText).toContain(`Without web search, ${t('without_search', 11)} of ${t('without_search', 10)} named it`);
  // The page never calls the source count a citation (see src/data/case-study.ts).
  expect(await page.locator('main').textContent()).not.toMatch(/\bcited\b/i);
  // The log: every change names a pull request of one of the three repositories. The two public ones
  // are linked; GenAI-Wednesday.de is private, so its pull requests are named without a link (2026-10-26).
  const changes = page.locator('#log li.change');
  const n = await changes.count();
  expect(n, 'the log has changes').toBeGreaterThan(0);
  for (let i = 0; i < n; i++) {
    const li = changes.nth(i);
    const hrefs = await li.locator('a[href*="/pull/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    if (/GenAI-Wednesday\/GenAI-Wednesday\.de#\d+ \(private repository\)/.test((await li.textContent()) ?? '')) {
      expect(hrefs, `change ${i + 1} names a private pull request and must not link it`).toEqual([]);
    } else {
      expect(hrefs, `change ${i + 1} links one pull request`).toHaveLength(1);
      expect(hrefs[0]).toMatch(/^https:\/\/github\.com\/(karero\/croftweaver|karero\/croftweaver-site)\/pull\/\d+$/);
    }
  }
});

// The home page's "See a finished website" leads here, so the hero answers "what was built, and can I
// inspect it?" before any figure, within the first screen of a desktop (1280×800): links, a disclosure that this is the maintainer's own site, and a
// dated screenshot (plan: docs/reviews/PLAN-2026-10-27-case-study-showcase.md).
test('case study — the hero shows what was built and where to inspect it, without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/case-study');
  const hero = page.locator('section.hero');
  const parts: [string, ReturnType<typeof hero.locator>][] = [
    ['the H1', hero.locator('h1')],
    ['the link to the live site', hero.locator('a[href="/"]')],
    ['the link to the source', hero.locator('a[href="https://github.com/karero/croftweaver-site"]')],
    ['the link to the log', hero.locator('a[href="#log"]')],
    ['the disclosure', hero.locator('.disclosure')],
  ];
  for (const [name, loc] of parts) {
    await expect(loc, `${name} is in the hero once`).toHaveCount(1);
    const box = await loc.boundingBox();
    expect(box, `${name} is rendered`).not.toBeNull();
    expect(box!.y + box!.height, `${name}: bottom edge within the first 800 px at 1280×800`).toBeLessThanOrEqual(800);
  }
  await expect(page.locator('#log h2'), 'the jump link lands on the log heading').toHaveCount(1);
  const disclosure = (await hero.locator('.disclosure').textContent())!.replace(/\s+/g, ' ');
  expect(disclosure).toContain('maintainer');
  expect(disclosure).toContain('not an independent customer project');
  // The screenshot: the folder holds exactly one desktop and one phone capture, both dated as the caption
  // says, and the page shows those two. Catches a caption that disagrees with the files and a file left
  // behind; it cannot tell when the pixels were captured (that is recorded in the pull request).
  const files = readdirSync(new URL('../public/images/case-study/', import.meta.url)).filter((f) => !f.startsWith('.')).sort();
  const dated = (kind: string) => files.filter((f) => new RegExp(`^croftweaver-com-home-${kind}-\\d{4}-\\d{2}-\\d{2}\\.webp$`).test(f));
  expect(dated('desktop'), 'one desktop capture').toHaveLength(1);
  expect(dated('phone'), 'one phone capture').toHaveLength(1);
  // Smaller copies of the desktop capture for phones (its srcset): same name and date, plus a width.
  const copies = files.filter((f) => /^croftweaver-com-home-desktop-\d{4}-\d{2}-\d{2}-\d+\.webp$/.test(f));
  expect(files, 'nothing else in public/images/case-study').toHaveLength(2 + copies.length);
  const captures = [...dated('desktop'), ...dated('phone')].sort();
  const captured = await hero.locator('figure figcaption time').getAttribute('datetime');
  for (const f of captures) expect(f, 'the caption date is the capture date in the file name').toContain(`-${captured}.webp`);
  for (const f of copies) expect(f, 'a copy is of the dated desktop capture').toMatch(new RegExp(`^croftweaver-com-home-desktop-${captured}-\\d+\\.webp$`));
  const imgs = hero.locator('figure img');
  const srcs = await imgs.evaluateAll((els) => els.map((e) => e.getAttribute('src')));
  expect(srcs.sort()).toEqual(captures.map((f) => `/images/case-study/${f}`));
  // Every srcset entry is a file in the folder whose width is its descriptor, and every copy is listed.
  const srcset = (await hero.locator('figure img[srcset]').getAttribute('srcset')) ?? '';
  const entries = srcset.split(',').map((e) => e.trim().split(/\s+/)).filter((e) => e[0]);
  for (const f of copies) expect(entries.map((e) => e[0]), `${f} is in the desktop capture's srcset`).toContain(`/images/case-study/${f}`);
  for (const [url, w] of entries) {
    expect(files.map((f) => `/images/case-study/${f}`), `${url} in the srcset is a file in public/images/case-study`).toContain(url);
    const natural = await page.evaluate((u) => new Promise<number>((ok) => { const i = new Image(); i.onload = () => ok(i.naturalWidth); i.onerror = () => ok(0); i.src = u; }), url);
    expect(`${natural}w`, `${url}: its srcset width is the file's own width`).toBe(w);
  }
  for (let i = 0; i < (await imgs.count()); i++) {
    const img = imgs.nth(i);
    expect((await img.getAttribute('alt'))?.trim(), 'the screenshot is described').toBeTruthy();
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth), { message: `${srcs[i]} loads` }).toBeGreaterThan(0);
  }
});

// The four summaries: each dated and sourced; no percentages from tiny numbers, no figure in colour (no
// green zero), and missing data said as such, never as 0. Figures from the CSV files are recomputed here
// from the files. The Google indexing date and the test count must each match an entry of the log on the
// page; that the hand-kept figures agree with their entries is checked at build time (CARDS in the data file).
test('case study — four dated, sourced summaries, with no false zeros', async ({ page }) => {
  const csv = (name: string) => readFileSync(new URL(`../public/data/${name}`, import.meta.url), 'utf8').trim().split('\n').slice(1).map((l) => l.split(','));
  const gsc = csv('croftweaver-com-search-console.csv');
  const ai = csv('croftweaver-com-ai-check.csv');
  await page.goto('/case-study');
  const s = page.locator('#summary');
  await expect(s.locator('h2')).toHaveCount(1);
  const cards = s.locator('article.card');
  await expect(cards.locator('h3')).toHaveText(['Technical output', 'Indexing', 'Google search', 'AI answers']);
  for (let i = 0; i < 4; i++) {
    expect(await cards.nth(i).locator('time').count(), `card ${i + 1} is dated`).toBeGreaterThan(0);
    await expect(cards.nth(i).locator('.source'), `card ${i + 1} names its source`).toContainText('Source:');
  }
  expect(await s.textContent()).not.toContain('%');
  const ink = await page.evaluate(() => getComputedStyle(document.body).color);
  const colours = await s.locator('.figure').evaluateAll((els) => els.map((e) => getComputedStyle(e).color));
  expect(colours.length).toBeGreaterThan(0);
  for (const c of colours) expect(c, 'figure colour equals the body text colour').toBe(ink);
  const fig = (card: number, row: string) => cards.nth(card).locator(`[data-row="${row}"] .figure`);

  // Google search: the period and both totals, from the file.
  const sum = (col: number) => gsc.reduce((n, r) => n + Number(r[col]), 0);
  const search = cards.nth(2);
  await expect(search.locator('time').first()).toHaveAttribute('datetime', gsc[0]![0]!);
  await expect(search.locator('time').nth(1)).toHaveAttribute('datetime', gsc[gsc.length - 1]![0]!);
  await expect(fig(2, 'appearances')).toHaveText(String(sum(2)));
  await expect(fig(2, 'clicks')).toHaveText(String(sum(1)));

  // AI answers: the newest day in the file, and its three "n of m".
  const last = [...new Set(ai.map((r) => r[0]!))].sort().pop()!;
  const t = (mode: string, col: number) => ai.filter((r) => r[0] === last && r[2] === mode).reduce((n, r) => n + Number(r[col]), 0);
  await expect(cards.nth(3).locator('time').first()).toHaveAttribute('datetime', last);
  await expect(fig(3, 'with-search-named')).toHaveText(`${t('with_search', 11)} of ${t('with_search', 10)}`);
  await expect(fig(3, 'with-search-sources')).toHaveText(`${t('with_search', 12)} of ${t('with_search', 10)}`);
  await expect(fig(3, 'without-search-named')).toHaveText(`${t('without_search', 11)} of ${t('without_search', 10)}`);

  // Indexing: its date is an observation in the log, and so is Bing's figure.
  const read = await cards.nth(1).locator('[data-row="google"] time').getAttribute('datetime');
  await expect(page.locator(`#log li.observation:has(.when time[datetime="${read}"])`).filter({ hasText: 'indexed' }),
    'the indexing card restates an observation of the same day').not.toHaveCount(0);
  const bingRead = await cards.nth(1).locator('[data-row="bing"] time').getAttribute('datetime');
  const bing = (await fig(1, 'bing').textContent())!.trim();
  await expect(page.locator(`#log li.observation:has(.when time[datetime="${bingRead}"])`).filter({ hasText: `Bing’s index held ${bing} pages` }),
    'the Bing figure restates an observation of the same day').toHaveCount(1);

  // Technical output: the test count belongs to a change in the log, of the same date, that names that count.
  const pr = await cards.nth(0).locator('[data-row="tests"] a').getAttribute('href');
  const merged = await cards.nth(0).locator('[data-row="tests"] time').getAttribute('datetime');
  const tests = (await fig(0, 'tests').textContent())!.trim();
  const change = page.locator('#log li.change').filter({ has: page.locator(`a[href="${pr}"]`) });
  await expect(change, 'the test count cites a change in the log').toHaveCount(1);
  await expect(change.locator('.when time')).toHaveAttribute('datetime', merged!);
  await expect(change).toContainText(`${tests} tests`);
});
