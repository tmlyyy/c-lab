"""Exercise the built application through the browser, without editor internals."""
import os
from pathlib import Path


def check_editor(browser, url, mobile):
    width, height = (390, 844) if mobile else (1440, 960)
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=mobile, locale='pt-BR')
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("""localStorage.setItem('c-lab-v1', JSON.stringify({
      passed:{lab_ready:123}, drafts:{pulse_total:'saved'}, normPassed:{lab_ready:123}
    }))""")
    page.goto(url + '#practice/list_rises')
    get = page.locator
    content = get('.cm-content')
    key = page.keyboard.press

    def capture(name):
        if os.getenv('CLAB_LOCAL_SHOTS'):
            path = Path(os.environ['CLAB_LOCAL_SHOTS'])
            page.screenshot(path=path / f'{browser.browser_type.name}-{width}-{name}.png')

    def lines():
        return get('.cm-line').all_text_contents()

    def check_caret(name):
        cursor = get('.cm-cursor').first
        cursor.wait_for()
        page.wait_for_timeout(100)
        assert cursor.evaluate("""c => {
          const r=c.getBoundingClientRect(), layer=getComputedStyle(c.parentElement);
          const line=document.querySelector('.cm-activeLine')?.getBoundingClientRect();
          return line && r.top < line.bottom && r.bottom > line.top && r.width >= 3 &&
            r.height >= 12 && layer.opacity === '1' && getComputedStyle(c).borderLeftColor === 'rgb(255, 255, 255)';
        }"""), name
        capture(name)

    def selection():
        box = get('.cm-selectionBackground').first
        box.wait_for()
        assert box.bounding_box()['width'] > 5
        assert box.evaluate("e=>getComputedStyle(e).backgroundColor") == 'rgb(87, 65, 110)'

    get('.statement-examples').wait_for()
    capture('guide')
    if mobile:
        get('button[data-pane=editor]').tap()
        content.tap()
    else:
        content.click()
    original = lines()
    key('Control+a')
    page.keyboard.type('alpha')
    assert lines() == ['alpha'], lines()
    key('Control+z')
    assert lines() == original, lines()
    key('Control+Shift+z')
    assert lines() == ['alpha']
    key('Control+z')
    key('Control+y')
    assert lines() == ['alpha']
    key('End')
    check_caret('end')
    key('Home')
    check_caret('start')
    key('Shift+End')
    selection()
    capture('keyboard')
    key('Control+c')
    page.wait_for_timeout(100)
    key('End')
    key('Enter')
    assert lines() == ['alpha', ''], lines()
    check_caret('blank')
    key('Tab')
    assert lines()[-1] == '\t', lines()
    key('Shift+Tab')
    assert lines()[-1] == '', lines()
    key('Control+v')
    page.wait_for_timeout(250)
    assert lines() == ['alpha', 'alpha'], lines()
    key('Control+z')
    assert lines() == ['alpha', ''], lines()
    get('.file-tab').last.click()
    assert content.get_attribute('contenteditable') == 'false'
    get('.file-tab').first.click()
    assert content.evaluate('e => e === document.activeElement')
    key('Control+y')
    assert lines() == ['alpha', 'alpha'], lines()
    key('Control+z')
    if mobile:
        get('button[data-pane=guide]').tap()
    get('#tab-pseudocode').click()
    if not mobile:
        get('#tab-pseudocode').focus()
        key('Control+Shift+z')
        assert lines() == ['alpha', 'alpha'], lines()
        key('Control+z')
    get('#locale').select_option('en')
    if mobile:
        get('button[data-pane=editor]').tap()
    content.focus()
    key('Control+y')
    assert lines() == ['alpha', 'alpha'], lines()
    get('#locale').focus()
    key('Control+z')
    assert lines() == ['alpha', ''], lines()
    key('Control+Shift+z')
    assert lines() == ['alpha', 'alpha'], lines()
    if not mobile:
        line = get('.cm-line').first.bounding_box()
        x, y = line['x'] + 14, line['y'] + line['height']/2
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x + 35, y, steps=8)
        page.mouse.up()
        selection()
        capture('mouse')
    state = page.evaluate("JSON.parse(localStorage.getItem('c-lab-v1'))")
    assert state['drafts']['pulse_total'] == 'saved'
    assert state['passed']['lab_ready'] == state['normPassed']['lab_ready'] == 123
    assert state['drafts']['list_rises'] == 'alpha\nalpha'
    assert not errors, errors
    print(browser.browser_type.name, width, 'editor passed')
    page.close()


def check_statements(page):
    # Navigate by hash just like catalog links. Never expose challenge-only cases.
    page.set_default_timeout(90000)
    result = page.evaluate("""async () => {
      const {exercises, tracks} = await import('/catalog.mjs');
      const {statements} = await import('/lessons/statements.mjs');
      const guide = document.getElementById('guide-content');
      const picker = document.getElementById('locale');
      let rows = 0;
      async function navigate(hash) {
        const changed = new Promise(resolve => window.addEventListener('hashchange',resolve,{once:true}));
        location.hash = hash;
        await changed;
      }
      for (const item of exercises) {
        await navigate('practice/' + item.id);
        for (const locale of ['en','pt-BR']) {
          picker.value = locale;
          picker.dispatchEvent(new Event('change'));
          const body = guide.textContent;
          const exampleRows = guide.querySelectorAll('tbody tr');
          const statement = statements[item.id][locale];
          if (!Object.values(statement).every(value => value && body.includes(value)) ||
              !body.includes(item.file) || !item.allowed.every(name => body.includes(name)) ||
              !body.includes(item.signature || 'main') ||
              exampleRows.length !== item.cases.length ||
              guide.scrollWidth > guide.clientWidth + 1 ||
              /undefined|NaN/.test(body)) throw Error(item.id + ' ' + locale);
          rows += exampleRows.length;
        }
      }
      await navigate('challenge/' + tracks[0].id + '/' + tracks[0].exercises[0]);
      return [rows, guide.querySelectorAll('tbody tr').length];
    }""")
    assert result == [410, 1], result
    print('50 bilingual statements and challenge visibility passed')
