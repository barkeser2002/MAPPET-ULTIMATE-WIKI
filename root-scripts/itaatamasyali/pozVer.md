# itaatamasyali.js — pozVer() (satır 203)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun mevcut morph'unu (veya yedegini) "egilme pozuna" gecirir.
// Eski morph state'e kaydedilir, boylece kalkarken aynen geri yuklenir.
function pozVer(hedef, states)
{
    if (!A.govde) return;

    try
    {
        var m = hedef.getMorph();
        var kayitli = Number(states.getNumber(K_MORPHVAR)) === 1;
        var tag;

        if (m !== null && m !== undefined)
        {
            var snbt = morphNbt(m);

            if (snbt.length === 0) return;

            // Orijinali sadece ilk seferde sakla (poz verilmis halini degil)
            if (!kayitli)
            {
                states.setString(K_MORPH, snbt);
                states.setNumber(K_MORPHVAR, 1);
            }

            tag = mappet.createCompound(snbt);
        }
        else
        {
            if (!YEDEK_MORPH_KULLAN) return;

            if (!kayitli)
            {
                states.setString(K_MORPH, "");
                states.setNumber(K_MORPHVAR, 1);
            }

            tag = mappet.createCompound(YEDEK_MORPH);
        }

        tag.setString("Pose", A.poz);
        hedef.setMorph(mappet.createMorph(tag));
    }
    catch (err) {}
}
```
