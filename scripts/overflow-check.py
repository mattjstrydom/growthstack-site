#!/usr/bin/env python3
"""Assert no horizontal overflow on every sitemap URL at 360, 390 and 414px,
with the mobile menu closed and open."""

from __future__ import annotations

import argparse
import sys
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

WIDTHS = (360, 390, 414)
HEIGHT = 844


def sitemap_paths(base: str, page) -> list[str]:
    res = page.goto(base.rstrip("/") + "/sitemap.xml", wait_until="networkidle")
    if not res or res.status != 200:
        raise SystemExit(f"Could not load sitemap.xml from {base} (status {res.status if res else 'none'})")
    root = ET.fromstring(page.content().split("<body>", 1)[-1].rsplit("</body>", 1)[0] if "<body>" in page.content() else page.content())
    # Playwright's content() for xml may be wrapped. Prefer response body via request.
    return []


def load_paths(base: str) -> list[str]:
    import urllib.request

    url = base.rstrip("/") + "/sitemap.xml"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 GrowthStackOverflowCheck"})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = r.read()
    # xml may be served as html or xml
    text = data.decode("utf-8", "replace")
    if "<urlset" not in text and "<html" in text.lower():
        raise SystemExit("sitemap.xml did not return an xml urlset")
    start = text.find("<?xml")
    if start < 0:
        start = text.find("<urlset")
    root = ET.fromstring(text[start:] if start >= 0 else text)
    paths = []
    for loc in root.iter():
        if loc.tag.endswith("loc") and loc.text:
            path = urlparse(loc.text.strip()).path or "/"
            paths.append(path)
    if not paths:
        raise SystemExit("No URLs in sitemap")
    return paths


def measure(page) -> tuple[int, int]:
    return tuple(
        page.evaluate("() => [document.documentElement.scrollWidth, window.innerWidth]")
    )


def open_menu(page) -> bool:
    btn = page.locator('button[aria-controls="mobile-navigation"]')
    if btn.count() == 0:
        return False
    btn.first.click()
    page.locator("#mobile-navigation.is-open").wait_for(state="visible", timeout=3000)
    return True


def close_menu(page) -> None:
    btn = page.locator('button[aria-controls="mobile-navigation"]')
    if btn.count() and btn.first.get_attribute("aria-expanded") == "true":
        btn.first.click()
        page.locator("#mobile-navigation.is-open").wait_for(state="hidden", timeout=3000)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--base", required=True, help="Origin, e.g. http://127.0.0.1:4173")
    args = parser.parse_args()
    base = args.base.rstrip("/")
    paths = load_paths(base)
    failures = []
    checks = 0

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for width in WIDTHS:
            context = browser.new_context(
                viewport={"width": width, "height": HEIGHT},
                is_mobile=True,
                has_touch=True,
                device_scale_factor=1,
            )
            page = context.new_page()
            for path in paths:
                url = base + (path if path.startswith("/") else "/" + path)
                page.goto(url, wait_until="domcontentloaded", timeout=30000)
                page.wait_for_timeout(150)
                sw, iw = measure(page)
                checks += 1
                status = "OK" if sw == iw else "FAIL"
                print(f"{status}  {width}px  closed  scrollWidth={sw} innerWidth={iw}  {path}")
                if sw != iw:
                    failures.append((path, width, "closed", sw, iw))
                opened = open_menu(page)
                if opened:
                    sw, iw = measure(page)
                    checks += 1
                    status = "OK" if sw == iw else "FAIL"
                    print(f"{status}  {width}px  open    scrollWidth={sw} innerWidth={iw}  {path}")
                    if sw != iw:
                        failures.append((path, width, "open", sw, iw))
                    close_menu(page)
                else:
                    print(f"WARN  {width}px  no menu button  {path}")
            context.close()
        browser.close()

    print()
    print(f"Checked {checks} viewport states across {len(paths)} pages x {len(WIDTHS)} widths.")
    if failures:
        print(f"FAILED {len(failures)}:")
        for path, width, state, sw, iw in failures:
            print(f"  {path} @ {width}px ({state}): scrollWidth {sw} != innerWidth {iw}")
        return 1
    print("All green: scrollWidth === innerWidth on every sitemap URL, menu closed and open.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
