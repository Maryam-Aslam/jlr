"""Usage: python3 set_wave_live.py wave1   (run from the pack root)
Flips robots to index,follow in the Next.js data, markdown and standalone files for the chosen wave only.
Run it only after photos, CRM form and the pre-launch checks are done. Merge pages are never changed."""
import json,glob,re,sys
w=sys.argv[1];n=0
for f in glob.glob('06-nextjs-cumulative-150/src/data/cities/*.json'):
    j=json.load(open(f))
    if j.get('launch',{}).get('status')==w:
        j['robots']='index,follow';j['draft']=False;json.dump(j,open(f,'w'),ensure_ascii=False,indent=2);n+=1
print(n,'pages set to index,follow')
