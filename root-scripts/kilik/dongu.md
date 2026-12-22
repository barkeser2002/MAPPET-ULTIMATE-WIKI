# kilik.js — dongu() (satır 161)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c, isim, kimlik)
{
    var p = null;
    var st = null;

    // 1) Dongu hala gecerli mi? (degilse biter, yeniden planlanmaz)
    try
    {
        p = c.getServer().getPlayer(isim);

        if (!p) return;   // oyuncu cevrimdisi

        st = p.getStates();

        if (sayi(st, "mh_aktif") !== 1 || sayi(st, "mh_kimlik") !== kimlik) return;   // durduruldu / yeni dongu basladi
    }
    catch (e0)
    {
        return;
    }

    // 2) Sonraki turu ONCE planla: asagida hata olsa da dongu olmez
    try
    {
        c.scheduleScript(KONTROL_TICK, function (ctx)
        {
            dongu(ctx, isim, kimlik);
        });
    }
    catch (ep)
    {
        mappet.getLogger().error("morph_kayit planlama hatasi: " + ep);
    }

    // 3) Kayit
    try
    {
        if (SILME_DAKIKA > 0 && (Date.now() - sayi(st, "mh_silme")) >= SILME_DAKIKA * 60000)
        {
            gecmisiTemizle(st);
            st.setNumber("mh_silme", Date.now());
        }

        if (sayi(st, "mh_geri") === 1) return;   // Script 2 geri sariyor

        var simdi = morphMetni(p);

        if (!st.has("mh_son") || String(st.getString("mh_son")) !== simdi)
        {
            gecmisEkle(st, simdi);

            // Sunucu geneli son morf kaydi: oyuncu cevrimdisi olsa bile morf secici okuyabilsin
            sonMorfKaydet(c, isim, simdi);
        }
    }
    catch (err)
    {
        mappet.getLogger().error("morph_kayit hata: " + err);
    }
}
```
