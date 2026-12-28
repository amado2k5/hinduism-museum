"""Make the festival records and the limited calendar from the harvested almanac.

Run with the raw folder and the independent Foundation calendar export as arguments.
The latter comes from comparing the Telugu calendar at noon in India.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
raw = Path(sys.argv[1])
comparison = {r[0]: r[2] for r in (l.split('\t') for l in Path(sys.argv[2]).read_text().splitlines())}
sample = 'texts/samples/festivals-rashtriya-panchang-2026-27.json'
days = {r['n']: r for r in json.loads((raw / sample).read_text())['days']}
official = 'official/rashtriya-panchang-english-2026-27.zip'
manifest = [json.loads(l) for l in (raw / 'manifests/harvest_manifest-official.jsonl').read_text().splitlines()]
url = next(r['source_url'] for r in manifest if r['local_path'] == official)
bali = 'https://www.indonesia.travel/gb/en/travel-ideas/culture/nyepi-balis-new-years-day-of-complete-silence'
book = 'source/rashtriya-panchang-2026-27'
nyepi = 'source/indonesia-travel-nyepi'
sources = [
    {'id':book,'kind':'document','label':'Rashtriya Panchang, Saka year 1948, festival tables','lic':'link-only','url':url,
     'publisher':'Positional Astronomy Centre, India Meteorological Department'},
    {'id':nyepi,'kind':'web-page','label':'Nyepi, the Balinese New Year','lic':'link-only','url':bali,
     'publisher':'Ministry of Tourism, Republic of Indonesia'},
]
def update(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=1)+'\n')

def source(loc):
    return {'id':book, 'url':url, 'loc':loc}

def record(slug, name, loc, relation=None):
    rec = {'id':'feast/'+slug, 'kind':'feast', 'label':name, 'src':[source(loc)],
           'unfiled':'The almanac is cited for festival names and dates only.'}
    if relation:
        rec['rel']=[['related_to',relation]]
    return rec

festivals = [
    ('janmashtami','Janmashtami',37,None),
    ('ganesha-chaturthi','Ganesha Chaturthi',41,'tradition/ganesha-worship-in-maharashtra'),
    ('durga-puja','Durga Puja',48,'tradition/shaktas-of-bengal'),
    ('diwali','Diwali',55,None),
    ('onam','Onam',33,None),
    ('shivaratri','Maha Shivaratri',81,'tradition/natha-yogis'),
    ('holi','Holi',86,None),
]
records = []
for slug,name,n,relation in festivals:
    row = days[n]
    term = 'Dipavali' if slug=='diwali' else name
    if term not in row['names']:
        raise ValueError(name)
    loc = 'Principal festivals and anniversaries, entry '+str(n)
    if slug=='durga-puja':
        loc += ' through 50'
    records.append(record(slug, name,loc,relation))
records.append(record('navaratri','Navaratri','Daily table, 11 October 2026, Saradiya Navaratrambha'))
records.append({'id':'feast/nyepi','kind':'feast','label':'Nyepi','unfiled':'The ministry page is cited for the name and meaning of the day.',
    'src':[{'id':nyepi,'url':bali,'loc':'Opening paragraph, on the Balinese Saka calendar'}],
    'said':[{'k':'record','s':0,'t':'Indonesia’s Ministry of Tourism describes Nyepi as the Balinese New Year, a day set aside for silence and meditation.'}],
    'rel':[['related_to','tradition/balinese-hinduism']]})
# The published day must agree with the independent month and lunar day.
# For Navaratri, the opening day comes from the daily entry, not the summary.
checks = [
    ('onam',days[33]['date'],'1948-5-13','Sravana Sukla Trayodasi'),
    ('janmashtami',days[37]['date'],'1948-5-23','Sravana Krishna Ashtami'),
    ('navaratri','2026-10-11','1948-7-1','Asvina Sukla Pratipad'),
    ('durga-puja',days[48]['date'],'1948-7-7','Asvina Sukla Saptami'),
    ('durga-puja',days[49]['date'],'1948-7-8','Asvina Sukla Ashtami'),
    ('durga-puja',days[50]['date'],'1948-7-9','Asvina Sukla Navami'),
    ('shivaratri',days[81]['date'],'1948-11-28','Magha Krishna Trayodasi'),
    ('holi',days[86]['date'],'1948-12-16','Phalguna Krishna Pratipad'),
]
for _,date,expected,_ in checks:
    if comparison[date]!=expected:
        raise ValueError(date)
for index, expected in [(41, '1948-6-4'), (55, '1948-7-30')]:
    if comparison[days[index]['date']] == expected:
        raise ValueError('Recheck the omitted date and the comparison count')
table = {'v':1,'id':'rashtriya-panchang','calendar':'shaka','title':'Festival days in the 1948 Saka year',
         'source':book,'rule':'The dates follow the published festival entries and the lunar day in the daily table of the Rashtriya Panchang.',
         'maker':{'name':'Positional Astronomy Centre, India Meteorological Department','url':url,'terms':'Dates and calendar facts only. The almanac is cited.'},
         'tested':['Eight of ten dates agreed with the Telugu lunar calendar in Apple Foundation at noon in Asia/Kolkata. Two differed.'],
         'limits':['These dates are for the places and communities named in the almanac. Other regions may count differently.',
                   'Ganesha Chaturthi and Diwali are omitted because the two sources gave different lunar days at noon. The table ends Durga Puja at Mahanavami. The almanac lists Vijaya Dasami separately for Bengal and Kerala.'],
         'days':[{'feast':'feast/'+slug,'on':date,'local':local,'where':'Bengal' if slug=='durga-puja' else 'India'} for slug,date,_,local in checks]}
(ROOT/'calendars').mkdir(exist_ok=True)
update(ROOT/'calendars/rashtriya-panchang.json',table)
path=ROOT/'schema/sources.json'
data=json.loads(path.read_text())
data['sources']=[s for s in data['sources'] if s['id'] not in (book,nyepi)]+sources
update(path,data)
path=ROOT/'ingest/selected/first.json'
data=json.loads(path.read_text())
for rec in data['records']:
    if rec['id']=='feast/pongal':
        rec['src']=rec['src'][:1]+[source('Principal festivals and anniversaries, entry 68')]
        rec['names'][0]['s']=0
update(path,data)
update(ROOT/'ingest/selected/feasts.json',{'v':1,'about':'Festival names and days, with their sources.','by':'Museum of Hinduism','model':'Codex','records':records})
path=ROOT/'ingest/order.json'
data=json.loads(path.read_text())
if not any(s['name']=='feasts' for s in data['steps']):
    data['steps'].append({'name':'feasts','run':'selected','stage':'library','list':'feasts'})
update(path,data)
path=ROOT/'schema/gaps.json'
data=json.loads(path.read_text())
for item in data['wanted']:
    if item['id'].startswith('axis/practice/festivals-'):
        item['has']=[r['id'] for r in records]+['feast/pongal']
update(path,data)
