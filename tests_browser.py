from playwright.sync_api import sync_playwright
import sys
res=[]
def ok(n,c): res.append((n,bool(c))); print('PASS' if c else 'FAIL',n)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1200,'height':760}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto(sys.argv[1]); c=pg.locator('.card'); new=pg.locator('#new-task')
    add=lambda t:(new.fill(t),new.press('Enter'))
    tab=lambda n:pg.locator('.tabs button',has_text=n).click()
    opened=lambda:pg.locator('.summary strong').inner_text()
    ok('Empty state shown on first visit',pg.locator('.empty').is_visible())
    add('   '); ok('Blank submission rejected with message',c.count()==0 and pg.get_by_role('alert').is_visible())
    for t in ['Submit weekly assignment','Practise React hooks','Read TypeScript handbook','Push project to GitHub']: add(t)
    ok('Tasks can be added',c.count()==4 and opened()=='4')
    box=lambda t:c.filter(has_text=t).get_by_role('checkbox')
    box('Read TypeScript').click(); ok('Mark as done updates count',opened()=='3')
    box('Read TypeScript').click(); ok('Done task can be made active',opened()=='4')
    box('Read TypeScript').click(); box('Practise React').click()
    tab('Active'); ok('Active filter',c.count()==2 and pg.locator('.card.done').count()==0)
    tab('Done'); ok('Done filter',c.count()==2 and pg.locator('.card.done').count()==2)
    tab('All'); ok('All filter',c.count()==4)
    def edit(old,val,key):
        pg.get_by_role('button',name=f'Edit "{old}"').click(); e=pg.locator('.edit'); e.fill(val); e.press(key)
    old='Push project to GitHub'
    edit(old,'Discarded','Escape'); ok('Escape cancels edit',c.filter(has_text=old).count()==1)
    edit(old,'  ','Enter'); ok('Blank edit keeps old title',c.filter(has_text=old).count()==1)
    edit(old,'Push TaskFlow to GitHub','Enter'); ok('Inline edit saves on Enter',c.filter(has_text='Push TaskFlow').count()==1)
    add('Temporary task'); pg.get_by_role('button',name='Delete "Temporary task"').click(); ok('Delete task',c.count()==4)
    before=c.all_inner_texts(); pg.reload(); ok('Tasks restored after refresh',c.all_inner_texts()==before and opened()=='2')
    pg.screenshot(path='screenshots/desktop.png')
    pg.set_viewport_size({'width':390,'height':844})
    ok('No horizontal scroll at 390px',pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    pg.screenshot(path='screenshots/mobile.png',full_page=True)
    ok('No console errors',not errs)
    pg.evaluate("localStorage.setItem('taskflow.tasks','{bad')"); pg.reload()
    ok('Corrupted storage does not crash',pg.locator('.empty').is_visible())
    b.close()
print(sum(r for _,r in res),'/',len(res))
