# fix_morphs.py — üst seviye kod

[← fix_morphs.py](index.md) · [← Master](../../wiki.md)

```python
with open(r"C:\Users\bkese\Desktop\mappet-arsiv\gojo_skills.js", encoding="utf-8-sig") as f:
    c = f.read()

subs = {
    'Name:"block",Block:"minecraft:lapis_block"':   'Name:"blockbuster.limitless_blue",Skin:"https://share.bariskeser.com/gojo/limitless_blue.png"',
    'Name:"block",Block:"minecraft:redstone_block"':'Name:"blockbuster.limitless_red",Skin:"https://share.bariskeser.com/gojo/limitless_red.png"',
    'Name:"block",Block:"minecraft:purpur_block"':  'Name:"blockbuster.limitless_purple",Skin:"https://share.bariskeser.com/gojo/limitless_purple.png"',
}

for old, new in subs.items():
    n = c.count(old)
    c = c.replace(old, new)
    print(f"  {n}x: {old[:55]}")

with open(r"C:\Users\bkese\Desktop\mappet-arsiv\gojo_skills.js", "w", encoding="utf-8") as f:
    f.write(c)
print("Done.")
```
