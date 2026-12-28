"""Read selected object records from the two open catalogues. No picture is copied."""
import csv,html,json,re,sys,unicodedata
from pathlib import Path
root=Path(__file__).resolve().parents[2]
catalog=Path(sys.argv[1])
choice=json.loads(Path(__file__).with_name('object-selection.json').read_text())
picked={(x['holder'],x['number']):x for x in choice}
assert len(picked)==100
def norm(s):
    return unicodedata.normalize('NFC',re.sub(r'\s+',' ',html.unescape(str(s or '')))).strip()
def clean(s):
    return re.sub(r'<[^>]+>','',norm(s)).strip(' []')
def write(path,body):
    path.write_text(json.dumps(body,ensure_ascii=False,indent=1)+'\n')
def kind(name):
    s=name.lower()
    for key,k in [('sculpture','statue'),('painting','painting'),('textile','textile'),('embroidery','textile'),('jewelry','jewellery'),('metalwork','metalwork'),('photograph','photograph'),('print','print'),('codex','codex'),('codices','codex'),('manuscript','manuscript'),('ceramic','ceramic')]:
        if key in s:return k
    return 'artefact'
def dates(shown, start, end):
    """Prefer a named century to numeric limits supplied for indexing."""
    century=re.fullmatch(r'(\d+)(?:st|nd|rd|th)(?:–(\d+)(?:st|nd|rd|th))? century(?: CE)?', shown)
    if century:
        first,last=century.groups()
        if not last:
            return {'start':{'y':int(first)*100,'p':'century'}}
        return {'start':{'y':(int(first)-1)*100+1,'p':'century'},'end':{'y':int(last)*100,'p':'century'}}
    if ' or ' in shown or re.fullmatch(r'\d{3,4}s(?: CE)?', shown):
        # Preserve alternatives and the holder's wording without inventing a continuous range.
        return {}
    if start and end and 0<start<=end<=2026:
        span={'start':{'y':start,'p':'circa'}}
        if start!=end:span['end']={'y':end,'p':'circa'}
        return span
    return {}

def rows():
    csv.field_size_limit(10**9)
    with (catalog/'MetObjects.csv').open(encoding='utf-8-sig') as f:
        for r in csv.DictReader(f):
            if ('met',r['Object ID']) in picked:yield 'met',r['Object ID'],r
    for r in json.loads((catalog/'cleveland-data.json').read_text()):
        if ('cleveland',str(r['id'])) in picked:yield 'cleveland',str(r['id']),r
data={}
for holder,number,r in rows():
    selection=picked[holder,number]
    if holder=='met':
        source='met-open-access'
        label=clean((r['Title'] or r['Object Name']).split('|')[-1])
        name='The Metropolitan Museum of Art'
        museum='metropolitan-museum-of-art'
        path='datasets/museums/MetObjects.csv'
        url=r['Link Resource'].replace('http://','https://')
        accession=r['Object Number']
        material=r['Medium']
        size=r['Dimensions']
        origin=(r['Culture'] or r['Country']).rstrip(', ')
        date=r['Object Date']
        credit=r['Credit Line']
        tags=norm(r['Tags'].replace('|',', '))
        start,end=int(r['Object Begin Date']),int(r['Object End Date'])
        maker=r['Artist Display Name']
        category=r['Classification']
    else:
        source='cleveland-open-access'
        label=clean(r['title'])
        name='The Cleveland Museum of Art'
        museum='cleveland-museum-of-art'
        path='datasets/museums/cleveland-data.json'
        accession=r['accession_number']
        url='https://clevelandart.org/art/'+accession
        material=r['technique']
        size=r['measurements']
        origin='; '.join(r['culture'])
        date=r['creation_date']
        credit=r['creditline']
        tags=''
        start,end=r['creation_date_earliest'],r['creation_date_latest']
        maker=''
        category=r['type']
    assert norm(label)==norm(selection['label']), (number,label,selection['label'])
    if not url.startswith('https://'):raise ValueError(number)
    history='The catalogue entry gives no account of how the object left its place.'
    if holder=='cleveland' and r['provenance']:
        steps=[]
        for entry in r['provenance']:
            text=entry['description'].lower()
            method=next((k for word,k in [('bequest','bequest'),('sold','sale'),('given','gift'),('gift','gift'),('purchase','purchase')] if word in text),None)
            if method and 'cleveland museum of art' in text:
                steps.append('The museum records a '+method+' to the Cleveland Museum of Art'+(' ('+entry['date']+')' if entry.get('date') else '')+'.')
        if steps:
            history=' '.join(steps)+' The catalogue does not say how it left its place of origin.'
        else:
            history='The catalogue lists previous holders. It does not say how the object left its place of origin.'
    facts=[('accession number',accession),('date in the words of the holder',date),('material',material),('dimensions',size),('origin',origin),('maker',maker),('credit',credit),('history',history)]
    tie=f'{name} gives this title: {label}.'
    if tags:tie=f'{name} indexes the object under {tags}.'
    obj={'id':f'object/{holder}-{number}','kind':kind(category),'label':norm(label),'file':path,'tie':tie,
         'rel':[['held_by','holder/'+museum]],'facts':[{'k':k,'v':norm(v)} for k,v in facts if norm(v)],
         'src':[{'id':'source/'+source,'url':url,'loc':'object '+number+', accession '+accession}]}
    obj.update(dates(date,start,end))
    if holder=='cleveland' and number in ('454739','94682','114252'):
        # The component numbers extend their parent accessions in the holder's records.
        parent={'454739':'147166','94682':'94681','114252':'114251'}[number]
        obj['rel'].append(['part_of','object/cleveland-'+parent])
    data[holder,number]=obj
assert len(data)==len(picked)
holder={'id':'holder/metropolitan-museum-of-art','file':'datasets/museums/MetObjects.csv','kind':'museum','label':'The Metropolitan Museum of Art','src':[{'id':'source/met-open-access','loc':'the museum’s open catalogue'}]}
write(root/'ingest/selected/objects.json',{'v':1,'about':'Objects from the open catalogues of the two museums.','by':'tools/ingest/objects.py','model':'Codex','records':[holder]+[data[k] for k in picked]})
path=root/'schema/sources.json'
sources=json.loads(path.read_text())
if not any(x['id']=='source/met-open-access' for x in sources['sources']):
    sources['sources'].append({'id':'source/met-open-access','kind':'museum-collection','label':'The Metropolitan Museum of Art, Open Access data','lic':'cc0','url':'https://github.com/metmuseum/openaccess','publisher':'The Metropolitan Museum of Art'})
write(path,sources)
path=root/'ingest/order.json'
order=json.loads(path.read_text())
if not any(x['name']=='objects' for x in order['steps']):
    order['steps'].append({'name':'objects','run':'selected','stage':order['steps'][-1]['stage'],'list':'objects'})
write(path,order)
