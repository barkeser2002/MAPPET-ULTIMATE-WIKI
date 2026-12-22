# Örnek: Meslek kazancı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](meslek-kazanci-3.md) · [sonraki](meslek-kazanci-5.md)

## Kod (devam)

```javascript
function kazandir(p, para)
{
    var st = p.getStates(), gun = Math.floor((Date.now() + SAAT_FARKI * 3600000) / 86400000);

    if (st.getNumber("rp_kazanc_gun") !== gun) { st.setNumber("rp_kazanc_gun", gun); st.setNumber("rp_kazanc", 0); }

    var kalan = GUNLUK_TAVAN - st.getNumber("rp_kazanc");

    if (kalan <= 0) { p.sendActionBar("§7Bugünkü kazanç sınırına ulaştın."); return; }

    para = Math.min(para, kalan);
    st.add("rp_kazanc", para);
    st.setNumber(PARA, st.getNumber(PARA) + para);
    p.sendActionBar("§a+" + para + " TL §7(bugün " + Math.floor(st.getNumber("rp_kazanc")) + "/" + GUNLUK_TAVAN + ")");
}
```

## Ayarlar

- `KIRMA`: meslek, blok kimliği ve ücret tablosu. `meta` yazarsan yalnız o alt tür ödenir.
- `AV`: canavar kimliği ve ücreti.
- `GUNLUK_TAVAN`: bir oyuncunun günde bu yolla kazanabileceği en çok para.
- `SAAT_FARKI`: günün gece yarısı değişmesi için saat dilimi farkı.

## Nasıl çalışır

- `block_break` blok daha kırılmadan çalışır ve kırma sonradan iptal edilebilir. Script bir tick bekler, blok gerçekten yok olduysa öder.
- Elle konan cevher ve kütükler bellekte işaretlenir ve ödenmez. İşaretler sunucu yeniden başlayınca silinir, pistonla itilen blok da işaretini kaybeder. Bu açıkların zararını `GUNLUK_TAVAN` sınırlar.
- Üründe işaret gerekmez, çünkü yalnız olgun olan (meta 7) ödenir ve büyümesi zaman alır.

## Geliştirme fikirleri

- Kazançla birlikte meslek deneyimi ver, seviye arttıkça ücreti yükselt.
- Canavar üreticisinden çıkanları ödememek için avda dünya ve bölge sınırı koy.
