# Rehber: Darbe biriktirme: alınan hasarı güce çevirme

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](darbe-biriktirme-2.md)

`darbeemilimi.js` iki işi tek scriptte toplar: hasar alındığında enerji biriktirir, elle çalıştırıldığında biriken enerjiyi baktığı hedefe boşaltır. Aynı `main` iki yerden çağrılır ve hangisi olduğunu hasar değerinden anlar:

```javascript
function main(c)
{
    var hasar = c.getValue("damage");

    if (hasar && hasar > 0) biriktir(c);      // entity_damaged tetikleyicisinden geldi
    else serbest(c);                          // oyuncu elle çalıştırdı
}
```

Biriktirme: yalnızca ağır darbeler sayılır, bir kısmı enerjiye döner, üst sınır vardır.

```javascript
var ESIK = 4, ORAN = 0.6, MAKS_ENERJI = 60, HAZIR_SEVIYE = 20;

function biriktir(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var hasar = c.getValue("damage");

    if (!hasar || hasar < ESIK) return;

    var st = p.getStates();
    var eski = st.getNumber("darbe_enerji");
    var yeni = Math.min(MAKS_ENERJI, eski + hasar * ORAN);

    st.setNumber("darbe_enerji", yeni);
    st.setNumber("darbe_zaman", Date.now());

    if (eski < HAZIR_SEVIYE && yeni >= HAZIR_SEVIYE) p.send("§6Enerji hazır! Karşı saldırı yapabilirsin.");
}
```

"Hazır" mesajı yalnızca eşik aşıldığı anda bir kez gönderilir (`eski < HAZIR_SEVIYE && yeni >= HAZIR_SEVIYE`); her darbede yinelenmez.

Sızma: enerji sonsuza kadar saklanmaz. Döngü kurmak yerine, okuma anında geçen süreye bakılıp azaltılır:
