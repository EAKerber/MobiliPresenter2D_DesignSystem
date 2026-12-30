from pathlib import Path
import hashlib,json,re,zipfile
root=Path(__file__).resolve().parent
manifest=json.loads((root/'manifest.json').read_text(encoding='utf-8'))
plan=(root.parents[1]/'MOBILIPRESENTER2D_PLANO_DIRETOR_CONSOLIDADO_v0.9.md').read_text(encoding='utf-8')
section=plan.split('# Anexo C',1)[1].split('<a id="anexo-d">',1)[0]
pins=dict(re.findall(r'\x60([^\x60]+\.txt)\x60\s*\|\s*\d+\s*\|\s*\x60([0-9a-f]{64})\x60',section))
sha=lambda b:hashlib.sha256(b).hexdigest()
assert len(pins)==len(manifest['sources'])==8
assert sha((root/'originals.zip').read_bytes())==manifest['archiveSha256']
with zipfile.ZipFile(root/'originals.zip') as z:
 assert set(z.namelist())==set(pins)
 parts=[]
 for entry in manifest['sources']:
  name=entry['name'];b=z.read(name)
  assert sha(b)==entry['sha256']==pins[name] and len(b)==entry['bytes']
  parts.append(b)
combined=b''.join(parts)
assert combined==(root/'literal-concatenation.bin').read_bytes()
assert sha(combined)==manifest['concatenationSha256']
print('DOC002 original preservation: PASS (8/8)')
