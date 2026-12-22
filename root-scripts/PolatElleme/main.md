# PolatElleme.js — main() (satır 60)

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
// ---------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------
function main(c)
{
    try
    {
        var oyuncu = c.getSubject();

        if (!oyuncu || !oyuncu.isPlayer()) return;

        if (!yetkiliMi(oyuncu))
        {
            oyuncu.send("§c[HATA] Bu scripti kullanma yetkin yok!");

            return;
        }

        var st = oyuncu.getStates();
        var simdi = new Date().getTime();

        if (simdi - Number(st.getNumber(K_SON)) < 800) return;

        st.setNumber(K_SON, simdi);
        st.add(K_LOOP, 1); // eski döngü varsa ölür

        if (Number(st.getNumber(K_AKTIF)) === 1)
        {
            st.setNumber(K_AKTIF, 0);
            oyuncu.send("§7Sabit ayarlı morph §cKAPALI§7. Yeni morph'un kendi ayarları geçerli.");

            return;
        }

        var morph = oyuncu.getMorph();

        if (!morph)
        {
            oyuncu.send("§cÖnce bir morph'a geçmelisin, ayarları ondan kaydedilecek!");

            return;
        }

        var nbt = mappet.toNBT(morph);
        var ayar = nbt.has("Settings") ? String(nbt.getCompound("Settings").stringify()) : "";
        var zorunlu = nbt.has("ForcedSettings") ? (nbt.getBoolean("ForcedSettings") ? 1 : 0) : -1;

        st.setNumber(K_AKTIF, 1);

        c.setValue("ad", String(oyuncu.getName()));
        c.setValue("loop", Number(st.getNumber(K_LOOP)));
        c.setValue("ayar", ayar);
        c.setValue("zorunlu", zorunlu);
        c.setValue("sonMorph", String(nbt.stringify()));
        c.setValue("can", canOku(oyuncu));
        c.setValue("duzelt", 0);
```
