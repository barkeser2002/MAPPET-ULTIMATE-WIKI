# Örnek: Şifreli kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](sifreli-kapi-2.md) · [sonraki](sifreli-kapi-4.md)

## Kod (devam)

```javascript
function dene(c, p, ctx, anahtar, girilen)
{
    var st = p.getStates(), kalan = st.getNumber("rp_sifre_kilit") - Date.now();

    if (kalan > 0) { ctx.get("not").label("§c" + Math.ceil(kalan / 1000) + " sn bekle"); return; }

    if (girilen === KAPILAR[anahtar].sifre)
    {
        st.reset("rp_sifre_yanlis");
        mappet.set("sifre." + p.getUniqueId(), "");
        p.closeUI();
        kapi(c, KAPILAR[anahtar].kapi);
        return;
    }

    st.add("rp_sifre_yanlis", 1);

    if (st.getNumber("rp_sifre_yanlis") >= DENEME)
    {
        st.reset("rp_sifre_yanlis");
        st.setNumber("rp_sifre_kilit", Date.now() + KILIT_MS);
        mappet.getLogger().warning("sifreli-kapi: " + p.getName() + " " + anahtar + " kapisinda " + DENEME + " kez yanildi");
    }

    mappet.set("sifre." + p.getUniqueId(), anahtar + "|");
    ctx.get("ekran").label("§f----");
    ctx.get("not").label("§cYanlış şifre");
    p.playStaticSound("minecraft:entity.villager.no", 0.6, 1);
}

// Demir kapının alt yarısında 4 biti açık demektir
function kapi(c, k)
{
    var anahtar = "kapi." + k.join(","), sira = Number(mappet.get(anahtar) || 0) + 1;

    mappet.set(anahtar, sira);
    durum(c.getWorld(), k, true);

    c.scheduleScript(ACIK_TICK, function (e)
    {
        // Kapı bu arada yeniden açıldıysa onu son açılışın çağrısı kapatır
        if (Number(mappet.get(anahtar)) === sira) durum(e.getWorld(), k, false);
    });
}
```
