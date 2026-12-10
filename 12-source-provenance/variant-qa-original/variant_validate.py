#!/usr/bin/env python3
"""Variant page batch validator.
Usage: python3 variant_validate.py <folder-of-json-payloads> [variant-master-data.json] [registry.txt]
Reads every *.json payload, joins it to variant-master-data.json by canonical URL and reports HARD failures
(block the batch) and WARNINGS (review). Format-agnostic: it scans all text in the payload."""
import sys,re,json,glob,os,collections
folder=sys.argv[1]; master=sys.argv[2] if len(sys.argv)>2 else os.path.join(os.path.dirname(__file__),'variant-master-data.json')
M={v['url']:v for v in json.load(open(master))['variants']}
REG=set(l.strip() for l in open(sys.argv[3])) if len(sys.argv)>3 and os.path.exists(sys.argv[3]) else None
COMPONENTS=['VariantHero','VariantQuickFacts','VariantServicePricing','VariantFitmentMatrix','VariantRepairScope','VariantSymptomsDiagnostic','VariantDecisionMatrix','VariantEngineIdentification','VariantUsedReconExplainer','VariantQuoteSteps','VariantRelatedLinks','VariantFaq']
CODES=['22DT','224DT','204DTD','204DTA','204DTF','204DTH','204DTY','306DT','448DT','DT306','204PT','PT204','PT153','PT306','306PS','508PN','508PS','AJ126','AJ133','AJ20D4','AJ21D4','Volvo 3.2']
BAN=re.compile(r"certified|JLR-trained|\bIMI\b|lowest price|in stock|we hold|guaranteed (price|fix|repair)|known failure|recall|success rate|instant quote|\b(TODO|TBD|FIXME)\b|workbook|registry|dossier|inventory|sign-off|verify before",re.I)
def strings(o,skip=('schema','jsonld','buildOnly')):
    if isinstance(o,str): yield o
    elif isinstance(o,dict):
        for k,v in o.items():
            if k in skip: continue
            yield from strings(v,skip)
    elif isinstance(o,list):
        for x in o: yield from strings(x,skip)
def find_url(o):
    for s in strings(o,skip=('schema',)):
        t=re.sub(r'^https?://[^/]+','',s.strip())
        if t in M: return t
    return None
report=[];allsent=collections.defaultdict(set)
for f in sorted(glob.glob(os.path.join(folder,'*.json'))):
    p=json.load(open(f)); name=os.path.basename(f); hard=[];warn=[]
    url=find_url(p)
    if not url: report.append((name,['URL not found in master data / inventory'],[])); continue
    v=M[url]; ec=v['engineOptions'][0]['code']; allowed_codes={o['code'] for o in v['engineOptions']}|{l['code'] for l in v['lookAlikeEngines']}
    text="\n".join(strings(p)); lines=[l for l in re.split(r'\n|(?<=[.!?])\s+',text) if l.strip()]
    # structure
    secs=p.get('sections') if isinstance(p,dict) else None
    if isinstance(secs,dict):
        if list(secs.keys())!=COMPONENTS: hard.append(f"component keys/order wrong: {list(secs.keys())}")
    else: warn.append('no top-level "sections" object found; component order not checked')
    # prices
    amounts={int(x.replace(',','')) for x in re.findall(r'£\s?([\d,]{2,6})',text)}
    allowed={70}
    if v['price']['mode']=='register': allowed|={v['price']['rebuildFrom'],v['price']['supplyFitFrom']}
    bad=sorted(a for a in amounts if a not in allowed)
    if bad: hard.append(f"price(s) not from the register mapping for this variant: {bad} (allowed {sorted(allowed)})")
    if v['price']['mode']=='quote' and (amounts-{70}): hard.append('quote-only variant shows a price')
    if amounts-{70} and 'All prices shown exclude VAT.' not in text: hard.append('VAT line missing')
    if re.search(r'engine[- ]only[^.\n]{0,60}£',text,re.I): hard.append('engine-only price shown')
    # SEO META price hook
    seo=p.get('seo',{}) if isinstance(p,dict) else {}; tt=seo.get('title','') or ''; dd=seo.get('description','') or ''
    if not tt or not dd: hard.append('SEO META: title or description missing')
    else:
        if len(tt)>66: warn.append(f'SEO META: title {len(tt)} chars (max 66)')
        if len(dd)>160: warn.append(f'SEO META: description {len(dd)} chars (max 160)')
        if v['price']['mode']=='register':
            if f"£{v['price']['rebuildFrom']:,}" not in tt: hard.append('SEO META: title lacks the rebuild price hook')
            if f"£{v['price']['rebuildFrom']:,}" not in dd or f"£{v['price']['supplyFitFrom']:,}" not in dd: hard.append('SEO META: description must show rebuild and supply & fit prices')
        elif re.search(r'£',tt+dd): hard.append('SEO META: price shown for a variant with no register price')
        if v['badge'] and v['badge'].split(' (')[0] not in tt: hard.append('SEO META: variant badge missing from title')
        if ec not in dd and not any(o['code'] in dd for o in v['engineOptions']): hard.append('SEO META: compatible engine code missing from description')
        if not re.search(r'supply',dd,re.I): hard.append('SEO META: supply & fit not mentioned in description')
    # engine / compatibility
    seen=set(re.findall(r'\b('+'|'.join(CODES)+r')\b',text))
    wrong=sorted(c for c in seen if c not in allowed_codes and c not in ('AJ126','AJ133','AJ20D4','AJ21D4'))
    if ec not in seen and not any(c in seen for c in allowed_codes): hard.append(f'engine code {ec} not mentioned')
    if wrong: warn.append(f'other engine codes mentioned (check each is a look-alike warning, not a fitment claim): {wrong}')
    # links to other engine pages
    for m in set(re.findall(r'/engines/([a-z0-9-]+)/',text)):
        ok={o['engineUrl'] for o in v['engineOptions']}|{l['engineUrl'] for l in v['lookAlikeEngines']}
        if f'/engines/{m}/' not in ok: warn.append(f'links to /engines/{m}/ which is not this variant’s engine or look-alike')
    # body / edition
    b=v['badge'] or ''
    # Only identity and body claims are restricted. Links to *other* SVR variants
    # are useful and must retain accurate anchor text, not be treated as fitment claims.
    own_sections={k: val for k,val in (secs or {}).items() if k != 'VariantRelatedLinks'}
    page_claim_text='\n'.join(strings({'seo':p.get('seo',{}),'identity':p.get('identity',{}),'sections':own_sections}))
    for tok in ('SVR','SVAutobiography'):
        if re.search(tok,page_claim_text) and tok not in b and tok not in (v['bodyStyle'] or ''): hard.append(f'body/content claims {tok} but badge is {b}')
    # hybrid
    if v['output']['type']!='engine output':
        if 'combined system output' not in text: hard.append('plug-in hybrid: "combined system output" wording missing')
        if re.search(r'\b%s\s*PS\b'%v['output']['ps'],text) and not re.search(r'%s\s*PS[^.\n]{0,40}(combined|system)'%v['output']['ps'],text,re.I): warn.append('hybrid output figure not labelled as combined system output')
    # years
    y=v['years']; parsed=[int(x) for x in re.findall(r'\d{4}',y)]; a,b2=(parsed[0],parsed[1]) if len(parsed)>=2 else ((1800,parsed[0]) if y.startswith('to ') else (parsed[0],parsed[0])) if parsed else (1800,2100)
    # A body-style availability qualifier, e.g. LWB (2014+), is not a year claim
    # for the current engine variant. Exclude exact body-style strings from year checks.
    year_text=text
    for body_phrase in [v.get('bodyStyle') or ''] + [part.strip() for part in (v.get('bodyStyle') or '').split(',')]:
        if body_phrase: year_text=year_text.replace(body_phrase,'')
    out=sorted({int(x) for x in re.findall(r'\b(20[0-3]\d)\b',year_text) if int(x)<a-1 or int(x)>b2+1})
    if out: warn.append(f'years outside {y}: {out}')
    # links
    for l in set(re.findall(r'\]\((/[^)\s#]*)|"(/[a-z0-9][^"\s#]*/)"',text)):
        pass
    for l in {x for t in re.findall(r'\]\((/[^)\s#]*)\)|href":\s*"(/[^"\s#]*)"',text) for x in t if x}:
        if REG is not None and l not in REG: hard.append(f'link not in registry: {l}')
    # faq
    faq=None
    if isinstance(secs,dict) and isinstance(secs.get('VariantFaq'),dict): faq=secs['VariantFaq'].get('items')
    if faq is not None and len(faq)!=8: hard.append(f'FAQ count {len(faq)} (need 8)')
    # banned and warranty
    for l in lines:
        if BAN.search(l): hard.append('banned/leak wording: '+l.strip()[:90])
        if re.search(r'12[- ]month',l,re.I) and not re.search(r'rebuild',l,re.I): warn.append('12-month warranty without "rebuild": '+l.strip()[:80])
        if re.search(r'three[- ]month|3[- ]month',l,re.I) and not re.search(r'usually|depend|confirm',l,re.I): warn.append('3-month warranty not hedged: '+l.strip()[:80])
    # failure claims
    allowed_pat=' '.join(a['pattern'] for a in v['allowedFailurePatterns']).lower()
    if re.search(r'(common|known|typical)[^.\n]{0,40}(fail|fault|problem)',text,re.I) and not allowed_pat: warn.append('engine has no recorded failure patterns but the text claims common faults')
    for l in lines:
        if len(l)>50: allsent[l.strip()].add(name)
    report.append((name,hard,warn))
tot=len(report); rep=sum(1 for s,v in allsent.items() if len(v)>=3)
print(f"{tot} pages | pages with HARD failures: {sum(1 for r in report if r[1])} | pages with warnings: {sum(1 for r in report if r[2])}")
print(f"repetition: {rep} of {len(allsent)} long sentences ({(rep/max(1,len(allsent))):.0%}) appear on 3+ pages (warning threshold 25% of non-UI sentences)")
for n,h,w in report:
    if h or w:
        print('\n'+n)
        for x in h: print('  HARD:',x)
        for x in w: print('  warn:',x)
