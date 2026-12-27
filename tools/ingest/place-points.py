#!/usr/bin/env python3
"""Writes the point of each place of ingest/selected/places.json from the GeoNames table.

Nobody types a coordinate. A place names its number in its row of source/geonames ("loc"); this program looks the number up in
the harvested table (allCountries.zip, CC BY 4.0, GeoNames) and writes the point that stands there. With --check it writes
nothing and says which points differ.

    python3 tools/ingest/place-points.py <path of allCountries.zip> [--check]
"""
import json
import os
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
LIST = os.path.join(HERE, '..', '..', 'ingest', 'selected', 'places.json')


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1:
        print(__doc__)
        return 2
    with open(LIST, encoding='utf-8') as f:
        data = json.load(f)
    # A country is a name here and gets no point: one dot says nothing true of a country.
    want = {}
    for r in data['records']:
        if r['kind'] == 'country':
            continue
        for s in r['src']:
            if s['id'] == 'source/geonames':
                want[s['loc']] = r
    found = {}
    with zipfile.ZipFile(args[0]) as z, z.open(z.namelist()[0]) as table:
        for line in table:
            number = line.split(b'\t', 1)[0].decode()
            if number in want:
                cols = line.decode('utf-8').split('\t')
                found[number] = [float(cols[4]), float(cols[5])]
    missing = sorted(set(want) - set(found))
    differ = [want[n]['id'] for n in found if want[n].get('geo') != found[n]]
    print(f'{len(want)} places name a number; {len(found)} found; {len(missing)} missing; {len(differ)} differ')
    for n in missing:
        print('missing:', n, want[n]['id'])
    if '--check' in sys.argv:
        for d in differ:
            print('differs:', d)
        return 1 if missing or differ else 0
    for n, point in found.items():
        want[n]['geo'] = point
    with open(LIST, 'w', encoding='utf-8') as f:
        f.write(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
    return 1 if missing else 0


if __name__ == '__main__':
    sys.exit(main())
