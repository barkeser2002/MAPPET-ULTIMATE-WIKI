# Örnek: Ehliyet sınavı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ehliyet-sinavi-2.md) · [sonraki](ehliyet-sinavi-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ham = mappet.get("sinav." + p.getUniqueId());

    if (!ctx || ctx.isClosed() || !ham) return;

    var d = JSON.parse(String(ham)), e = /^s(\d+)_(\d+)$/.exec(String(ctx.getLast() || ""));

    if (!e || parseInt(e[1], 10) !== d.sira) return;

    if (parseInt(e[2], 10) === SORULAR[d.sira].dogru) d.dogru++;

    d.sira++;

    if (d.sira < SORULAR.length)
    {
        mappet.set("sinav." + p.getUniqueId(), JSON.stringify(d));
        soruAc(c, p, d.sira);
        return;
    }

    mappet.set("sinav." + p.getUniqueId(), "");
    p.closeUI();
    bitir(p, d.dogru);
}

function bitir(p, dogru)
{
    var sonuc = dogru + "/" + SORULAR.length + " doğru";

    if (dogru < GECME) { p.send("§cKaldın: " + sonuc + ". En az " + GECME + " gerekiyordu."); return; }

    p.getStates().setNumber("rp_ehliyet", 1);
    p.send("§aTebrikler, ehliyetini aldın! §7(" + sonuc + ")");
    p.playStaticSound("minecraft:entity.player.levelup", 1, 1);
}
```

## Ayarlar

- `UCRET`: sınav ücreti. Kalan oyuncuya geri verilmez.
- `GECME`: geçmek için gereken doğru sayısı.
- `BEKLEME_MS`: iki sınav arasındaki süre.
- `SORULAR`: `dogru` alanı doğru seçeneğin sırasıdır ve 0'dan başlar.

## Nasıl çalışır

- Doğru cevap istemciye hiç gitmez. Düğmenin kimliği yalnız soru ve seçenek numarasıdır (`s2_1`), puanı sunucu tutar.
- Kimlikte soru numarası olduğu için aynı düğmeye çift tıklamak sonraki soruya cevap sayılmaz.
- Ücret ve bekleme süresi sınav başlarken işler. Menüyü yarıda kapatan oyuncu hakkını yakar, böylece soruları görüp çıkmak bedava olmaz.
