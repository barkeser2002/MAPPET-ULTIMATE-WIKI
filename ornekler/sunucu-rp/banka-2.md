# Örnek: Banka ve günlük faiz

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](banka.md) · [sonraki](banka-3.md)

## Kod (devam)

```javascript
function oku(p, anahtar)
{
    return Math.floor(p.getStates().getNumber(anahtar));
}

// Son hesaplamadan beri geçen tam günler için faiz ekler, eklenen tutarı döndürür
function faizIsle(p)
{
    var st = p.getStates(), simdi = Date.now(), son = st.getNumber("rp_banka_an");

    if (son <= 0 || oku(p, BANKA) < 1) { st.setNumber("rp_banka_an", simdi); return 0; }

    var gun = Math.floor((simdi - son) / GUN_MS);

    if (gun < 1) return 0;

    var faiz = Math.floor(oku(p, BANKA) * GUNLUK_FAIZ * Math.min(gun, EN_COK_GUN));

    faiz = Math.min(faiz, FAIZ_TAVANI);
    st.setNumber("rp_banka_an", son + gun * GUN_MS);      // artan saatler bir sonrakine kalır
    st.setNumber(BANKA, oku(p, BANKA) + faiz);

    return faiz;
}

// Yeni yatan para geçmiş saatler için faiz almasın: sayaç, eklenen payın ağırlığı kadar ileri kayar
function sayacKaydir(p, eklenen)
{
    var st = p.getStates(), simdi = Date.now(), eski = oku(p, BANKA);
    var gecen = Math.max(0, simdi - st.getNumber("rp_banka_an"));

    st.setNumber("rp_banka_an", simdi - gecen * eski / (eski + eklenen));
}
```
