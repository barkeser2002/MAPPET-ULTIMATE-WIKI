# PolatElleme.js — dongu() (satır 124)

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dongu-2.md)

```javascript
// ---------------------------------------------------
//  DÖNGÜ: morph değişti mi? -> eski ayarları yeni morph'a giydir
// ---------------------------------------------------
function dongu(c)
{
    try
    {
        var o = c.getServer().getPlayer(String(c.getValue("ad")));

        if (o === null || o === undefined) return;

        var st = o.getStates();

        if (Number(st.getNumber(K_AKTIF)) !== 1 || Number(c.getValue("loop")) !== Number(st.getNumber(K_LOOP))) return;

        var can = Number(c.getValue("can"));
        var duzelt = Number(c.getValue("duzelt"));
        var morph = o.getMorph();

        if (morph)
        {
            var nbt = mappet.toNBT(morph);
            var tam = String(nbt.stringify());

            if (tam !== String(c.getValue("sonMorph")))
            {
                // Morph değişti. Canı değişimden ÖNCEKİ değere geri getireceğiz.
                var ayar = String(c.getValue("ayar"));
                var zorunlu = Number(c.getValue("zorunlu"));
                var mevcutAyar = nbt.has("Settings") ? String(nbt.getCompound("Settings").stringify()) : "";

                if (mevcutAyar !== ayar)
                {
                    if (ayar === "")
                    {
                        nbt.remove("Settings");
                    }
                    else
                    {
                        nbt.setNBT("Settings", ayar);
                    }

                    if (zorunlu >= 0) nbt.setByte("ForcedSettings", zorunlu);

                    o.setMorph(mappet.createMorph(String(nbt.stringify())));
```
