# Örnek: Karakter sihirbazı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](karakter-sihirbazi-6.md)

## Kod (devam)

```javascript
function bitir(p, s)
{
    var st = p.getStates();

    st.setString("krk_ad", s.ad + " " + s.soyad);
    st.setString("krk_sinif", SINIFLAR[s.sinif].ad);

    for (var i = 0; i < 3; i++) st.setNumber("krk_puan_" + i, SINIFLAR[s.sinif].puan[i] + s.ek[i]);

    st.setNumber("krk_var", 1);
    mappet.set("sihirbaz." + p.getName(), null);
    p.closeUI();
    p.sendTitleDurations(10, 50, 10);
    p.sendTitle("§b" + s.ad + " " + s.soyad);
    p.sendSubtitle("§7" + SINIFLAR[s.sinif].ad + " olarak yola çıktın");
}
```

## Geliştirme fikirleri

- Sınıfa göre başlangıç eşyası vermek.
- Özet adımına karakter görünüşünü [morph önizlemesiyle](../../rehberler/arayuz/onizleme.md) koymak.

## İlgili sayfalar

- [Rehber: sekmeli ve çok sayfalı panel](../../rehberler/arayuz/sekmeli-panel.md)
- [Rehber: JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Rehber: state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
