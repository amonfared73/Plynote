"""Pipe decompressed Lichess puzzle CSV into this script from the project root."""
import csv,sys,json,random
from pathlib import Path
bins=[[],[],[]]
seen=set()
targets=[16667,16667,16666]
for row in csv.DictReader(sys.stdin):
    rating=int(row['Rating'])
    slot=0 if rating<1200 else 1 if rating<1800 else 2
    if len(bins[slot])>=targets[slot]:continue
    if int(row['Popularity'])<80 or int(row['RatingDeviation'])>100 or int(row['NbPlays'])<50:continue
    moves=row['Moves'].split()
    if not 2<=len(moves)<=16 or len(moves)%2:continue
    key=row['FEN'].split()[0]
    if key in seen:continue
    seen.add(key)
    bins[slot].append([row['PuzzleId'],row['FEN'],row['Moves'],rating,row['Themes']])
    if list(map(len,bins))==targets:break
print(list(map(len,bins)),file=sys.stderr)
assert list(map(len,bins))==targets
rng=random.Random(121)
for name,rows in zip(['easy','medium','hard'],bins):
    rng.shuffle(rows)
    Path('assets/'+name+'.json').write_text(json.dumps(rows,separators=(',',':')))
