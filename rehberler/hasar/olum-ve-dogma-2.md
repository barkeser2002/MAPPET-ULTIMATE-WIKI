# Rehber: Ölüm ve yeniden doğma akışı

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](olum-ve-dogma.md) · [sonraki](olum-ve-dogma-3.md)

Scriptin başındaki sürüm notları bu tür bir sistemde nelerin ters gittiğinin iyi bir listesidir:

- Süre yalnızca oyuncu çevrimiçiyken akmalı. Bitiş zamanını saat olarak saklarsan oyuncu çıkıp bekleyerek cezayı atlatır; kalan süreyi saklayıp çevrimiçiyken azaltırsan atlatamaz. Script kalan süreyi 10 saniyede bir ve çıkışta kaydeder.
- Dönüşte düşme mesafesini sıfırla. Yüksekte geçen dakikalar boyunca biriken düşme mesafesi, yere inen oyuncuyu yeniden öldürebilir.
- Hapisteyken yeniden ölmek dönüş noktasını değiştirmemeli, yoksa oyuncu hapis konumuna "geri döner".
- Lav, boşluk, boğulma gibi ölümlerde ölüm yerine değil doğma noktasına dön; yoksa oyuncu döndüğü anda yeniden ölür. Script bunu ölüm türüne bakarak ayırır.
- Oyuncuyu her tick ışınlama. Konumu kontrol et, yalnızca kaydıysa geri koy.
- Veriyi sunucu state'inde, oyuncu kimliğiyle tut; bazı sunucu yazılımlarında oyuncu state'i kaybolabiliyor.

Sayaç, kalan süreyi azaltıp ekrana yazar:

```javascript
function sayac(c)
{
    var p = c.getSubject();

    if (!p) return;                                   // çıktı: döngü biter, kalan süre kayıtlı

    var st = c.getServer().getStates();
    var k = "hapis_kalan." + p.getUniqueId();
    var kalan = st.getNumber(k) - 1000;

    if (kalan <= 0) { serbestBirak(c, p); return; }

    st.setNumber(k, kalan);
    p.sendSubtitle("§cKalan süre: " + sureYazi(Math.ceil(kalan / 1000)));
    p.sendTitle("§4§lHapistesin");
    c.scheduleScript("sayac", 19);     // içeriden 19 = 20 tick'te bir
}

function sureYazi(sn)
{
    var d = Math.floor(sn / 60), s = sn % 60;

    return (d < 10 ? "0" : "") + d + ":" + (s < 10 ? "0" : "") + s;
}
```
