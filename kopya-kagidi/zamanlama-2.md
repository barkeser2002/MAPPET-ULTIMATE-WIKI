# Kopya kâğıdı: Zamanlama

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](zamanlama.md)

## Döngü iskeleti

```javascript
function dongu(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (p.getStates().getNumber("ornek_acik") !== 1) return;   // bitiş koşulu en başta

    // ... her turda yapılacak iş

    c.scheduleScript("dongu", 9);     // içeriden 9 = 10 tick'te bir
}
```

Bekleyen `while` yazılmaz, sunucuyu dondurur ([hata avı H3](../calismalar/hata-avi/bekleyen-while.md)). Aynı döngünün iki kez başlaması: [hata avı H5](../calismalar/hata-avi/cift-dongu.md).

## Bekleme süresi

```javascript
function hazirMi(p, anahtar, ms)
{
    var st = p.getStates();
    var simdi = Date.now();

    if (simdi < st.getNumber(anahtar)) return false;

    st.setNumber(anahtar, simdi + ms);

    return true;
}
```

`if (!hazirMi(p, "atilma_bitis", 5000)) return;` satırı beş saniyelik bekleme koyar. Kalan süreyi gösteren hali: [çalışma B4](../calismalar/baslangic/bekleme-sureli-sifa.md).
