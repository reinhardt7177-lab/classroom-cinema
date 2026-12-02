"""Run from any directory with Chrome and the packages in requirements.txt."""
from base64 import b64decode
from pathlib import Path
from json import loads

from PIL import Image
from playwright.sync_api import expect, sync_playwright
from pypdfium2 import PdfDocument

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"


def check_materials(films, activities):
    source = (ASSETS / "worksheets/pdfs.js").read_text(encoding="utf-8")
    bundle = loads(source.removeprefix("globalThis.classroomWorksheetPdfs = ").strip().removesuffix(";"))
    ids = {film["id"] for film in films}
    assert len(films) == len(ids) == 183
    assert ids == set(activities) == set(bundle)
    for film in films:
        key = film["id"]
        assert set(film["grades"]).intersection("123456"), key
        for name in (f"{key}.webp", f"{key}-worksheet-preview.webp"):
            with Image.open(ASSETS / name) as image:
                assert image.format == "WEBP", name
                image.load()
        pdf = (ASSETS / "worksheets" / f"{key}.pdf").read_bytes()
        assert pdf == b64decode(bundle[key], validate=True), key
        with PdfDocument(pdf) as document:
            assert len(document) == 1, key
            page = document[0]
            assert tuple(round(value) for value in page.get_size()) == (595, 842), key
            text = "".join(page.get_textpage().get_text_range().split())
            activity = activities[key]
            for label in (film["title"], activity["output"], *activity["labels"], activity["check"], *film["codes"]):
                assert "".join(label.split()) in text, (key, label)
            if activity.get("reading"):
                assert "".join(activity["reading"].split()) in text, key


def check_classroom():
    with sync_playwright() as runtime:
        browser = runtime.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 1280, "height": 720})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto((ROOT / "index.html").as_uri())
        cards = page.locator("#catalog .cover-button")
        expect(cards).to_have_count(183)
        films, activities = page.evaluate("[films, worksheetActivities]")
        for key in ["garfield", "sneakerella", "brave", "willoughbys", "ron", "classfilm-bd71679e8756", "classfilm-c9550d9c621f", "classfilm-b73e63108134", "classfilm-1992ca867805", "classfilm-bb40679b20a8"]:
            card = page.locator(f'#catalog .cover-button[data-detail="{key}"]')
            card.click()
            detail = page.locator("#film-detail")
            expect(detail).to_contain_text(activities[key]["output"])
            expect(detail).to_contain_text("공식 작품 페이지 확인")
            assert detail.locator(".worksheet-page img").evaluate("im => im.decode().then(() => im.naturalWidth > 0)")
            with page.expect_download() as download:
                detail.locator(".pdf-link").click()
            assert download.value.path().read_bytes() == (ASSETS / f"worksheets/{key}.pdf").read_bytes()
            page.keyboard.press("Escape")
        assert page.evaluate("films.every(f => playbackByUrl[filmUrl(f)])")
        assert page.evaluate("films.filter(f => playbackByUrl[filmUrl(f)].status === 'played').length") == 26
        assert page.evaluate("playbackLabel({url:'changed'})") == "본편 링크 다시 확인 필요"
        page.locator(".lesson-options summary").click()
        playback_filter = page.get_by_role("combobox", name="본편 확인 상태", exact=True)
        for status in ["played", "subscription", "listing"]:
            playback_filter.select_option(status)
            expected = page.evaluate("s => films.filter(f => playbackByUrl[filmUrl(f)].status === s).map(f => f.id)", status)
            assert set(cards.evaluate_all("nodes => nodes.map(n => n.dataset.detail)")) == set(expected)
        page.locator("#clear-filters").click()
        expect(playback_filter).to_have_value("")
        page.select_option("#lesson-budget", "40")
        lightning = page.locator('#catalog article').filter(has=page.locator('[data-detail="lightning-cape"]'))
        expect(lightning).to_contain_text("3분 50초 남음")
        expect(page.locator('#catalog [data-detail="hoppers"]')).to_have_count(0)
        page.select_option("#intro-minutes", "5")
        expect(lightning).to_contain_text("0분 50초 남음")
        lightning.locator(".cover-button").click()
        timing = page.locator(".lesson-timing")
        expect(timing).to_contain_text("39분 10초")
        expect(timing).to_contain_text("0분 50초 남음")
        page.keyboard.press("Escape")
        page.select_option("#activity-minutes", "15")
        expect(lightning).to_have_count(0)
        page.locator("#clear-filters").click()
        page.select_option("#activity-filter", "map")
        page.locator('[data-grade="4"]').click()
        page.locator('#catalog .cover-button[data-detail="hoppers"]').click()
        detail = page.locator("#film-detail")
        expect(detail).to_contain_text("로그인·구독 안내 확인")
        expect(detail).to_contain_text("3차시 예상")
        expect(detail.locator(".lesson-timing")).not_to_contain_text("부족")
        detail.locator("summary").click()
        expect(detail).to_contain_text("사람은 어디로 다니고 비버는 어디로 갈까?")
        assert detail.locator(".worksheet-page img").evaluate("im => im.decode().then(() => im.naturalWidth > 0)")
        with page.expect_download() as download:
            detail.locator(".pdf-link").click()
        assert download.value.path().read_bytes() == (ASSETS / "worksheets/hoppers.pdf").read_bytes()
        page.keyboard.press("Escape")
        page.locator("#clear-filters").click()
        for width, height in [(1280, 720), (1024, 768), (768, 1024), (390, 844), (844, 390)]:
            page.set_viewport_size({"width": width, "height": height})
            for zoom in [1, 2]:
                page.evaluate("z => document.documentElement.style.zoom = z", zoom)
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.set_viewport_size({"width": 1280, "height": 720})
        page.evaluate("document.documentElement.style.zoom = 1")
        check_materials(films, activities)
        board = browser.new_page()
        entries = []

        def board_api(route):
            if route.request.method == "POST":
                entries.append({**route.request.post_data_json, "status": "접수됨"})
                route.fulfill(status=201)
            else:
                route.fulfill(json=entries)

        board.route("**/rest/v1/cinema_requests*", board_api)
        board.goto((ROOT / "index.html").as_uri())
        board.locator("#search").fill("우리 반 추천 영화")
        board.get_by_text("이 영화 신청하기", exact=True).click()
        expect(board.get_by_label("영화 제목")).to_have_value("우리 반 추천 영화")
        board.get_by_label("추천 학년").select_option("4")
        board.get_by_label("어떤 수업").fill("우정에 대해 이야기해요.")
        board.get_by_role("button", name="공개 신청하기").click()
        expect(board.locator("#requests li")).to_contain_text("초등 4학년 · 접수됨")
        for width, height in [(1280, 720), (1024, 768), (768, 1024), (390, 844), (844, 390)]:
            board.set_viewport_size({"width": width, "height": height})
            for zoom in [1, 2]:
                board.evaluate("z => document.documentElement.style.zoom = z", zoom)
                assert board.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        board.close()
        assert all(isinstance(f["minutes"], (int, float)) and f["minutes"] >= 20 and f["duration"] for f in films)
        assert all(f.get("durationBand") != "short" for f in films)
        assert all(f["platform"] in {"youtube", "netflix", "disney", "tving", "watcha"} for f in films)
        assert {"piper", "bory", "cinema-008"}.isdisjoint(activities)
        assert activities["walle"]["reading"] and "다짐" in activities["walle"]["labels"][-1]
        sheet = browser.new_page()
        examples = {activity["format"]: key for key, activity in activities.items()}
        for key in examples.values():
            sheet.goto((ROOT / "worksheet.html").as_uri() + "?film=" + key)
            expect(sheet.locator(".ws-slot b")).to_have_count(len(activities[key]["labels"]))
            expect(sheet.locator(".ws-project h2")).to_have_text(activities[key]["output"])
        sheet.set_viewport_size({"width": 390, "height": 844})
        sheet.evaluate("document.documentElement.style.zoom = '2'")
        assert sheet.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        sheet.goto((ROOT / "index.html").as_uri() + "#worksheet/our-world")
        sheet.locator('textarea[name="after"]').fill("두 친구에게 건네고 싶은 말을 적어요.")
        expect(sheet.locator("#paper .ws-project > p")).to_have_text("두 친구에게 건네고 싶은 말을 적어요.")
        sheet.locator('[data-paper="teacher"]').click()
        expect(sheet.locator(".teacher-notes")).to_contain_text(activities["our-world"]["check"])
        assert sheet.evaluate("""films.every(f => {
            const values = teacherNotes(f, defaultSheet(f)).map(([, value]) => value);
            return values.length === new Set(values).size && values.includes(worksheetActivities[f.id].check);
        })""")
        sheet.close()
        for grade, count in enumerate([5, 14, 33, 36, 26, 16], start=1):
            page.locator(f'[data-grade="{grade}"]').click()
            expected = {film["id"] for film in films if str(grade) in film["grades"]}
            assert set(cards.evaluate_all("nodes => nodes.map(n => n.dataset.detail)")) == expected
            assert sum(key.startswith("cinema-") for key in expected) == count
        page.locator('[data-grade=""]').click()
        for group in sorted({film["group"] for film in films}):
            page.select_option("#group-filter", str(group))
            expected = {film["id"] for film in films if film["group"] == group}
            assert set(cards.evaluate_all("nodes => nodes.map(n => n.dataset.detail)")) == expected
        page.select_option("#group-filter", "")
        page.locator('[data-grade="5"]').click()
        page.locator('#catalog .cover-button[data-detail="cinema-001"]').click()
        detail = page.locator("#film-detail")
        expect(detail.locator("#detail-title")).to_have_text("소나기")
        expect(detail.locator("#detail-worksheet-heading")).to_have_text(activities["cinema-001"]["output"])
        assert detail.locator(".worksheet-page img").evaluate("im => im.decode().then(() => im.naturalWidth > 0)")
        with page.expect_download() as download:
            detail.locator(".pdf-link").click()
        assert download.value.path().read_bytes() == (ASSETS / "worksheets/cinema-001.pdf").read_bytes()
        page.keyboard.press("Escape")
        page.locator('[data-grade="4"]').click()
        page.locator('#catalog .cover-button[data-detail="our-world"]').click()
        detail = page.locator("#film-detail")
        expect(detail.locator("#detail-title")).to_have_text("우리들")
        page.evaluate("document.documentElement.style.zoom = '2'")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        assert detail.evaluate("d => d.scrollWidth <= d.clientWidth + 1")
        assert detail.locator(".worksheet-page img").evaluate("im => im.decode().then(() => im.naturalWidth > 0)")
        with page.expect_download() as download:
            detail.locator(".pdf-link").click()
        assert download.value.path().read_bytes() == (ASSETS / "worksheets/our-world.pdf").read_bytes()
        assert not errors, errors
        browser.close()


if __name__ == "__main__":
    check_classroom()
    print("Verified 183 worksheets, six grade filters, topic filters, detail view, 200% layout and PDF download.")
