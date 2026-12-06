# Rehber: Morph geçmişi ve geri alma

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](morph-gecmisi.md)

```javascript
function birAdimGeri(p)
{
    var st = p.getStates();
    var n = st.getNumber("mh_n");

    if (n < 2) return false;                 // geri gidecek kayıt yok

    st.reset("mh_" + (n - 1));
    st.setNumber("mh_n", n - 1);

    var metin = st.getString("mh_" + (n - 2));

    if (metin === MORPH_YOK) p.setMorph(null);
    else p.setMorph(mappet.createMorph(metin));

    st.setString("mh_son", metin);           // kayıt scripti bunu yeni değişiklik sanmasın

    return true;
}
```

`mh_son` güncellenmezse kayıt scripti geri alınan morph'u "yeni değişiklik" diye yeniden geçmişe ekler ve geri alma hiç bitmez. Otomatik modda (en başa kadar adım adım sarma) aynı nedenle sarma süresince kayıt durdurulur: `mh_geri` bayrağı 1 yapılır, bitince 0'a çekilir; kayıt scripti bayrak 1 iken o oyuncuyu atlar.

Otomatik sarma, adımlar arasında bekleyerek:

```javascript
function sarBaslat(c)
{
    c.getSubject().getStates().setNumber("mh_geri", 1);
    sar(c);
}

function sar(c)
{
    var p = c.getSubject();

    if (!p) return;

    if (birAdimGeri(p)) c.scheduleScript("sar", 10);
    else p.getStates().setNumber("mh_geri", 0);
}
```

Dikkat edilecekler:

- Morph NBT'si büyüktür. 20 kayıt sınırı ve çıkışta temizleme (`player_logout` tetikleyicisinde `resetMasked("mh_*")`) oyuncu verisinin şişmesini önler.
- Kayıt döngüsü oyuncu başınadır; oyuncu çıkınca `c.getSubject()` boş kalır ve döngü kendiliğinden biter.
- Aynı listeyi tek JSON anahtarında tutmanın yolu [liste ve geçmiş](../veri-saklama/liste-ve-gecmis.md) sayfasında. Tek seferlik yedekleme için bkz. [morph yedekleme](../../teknikler/morph-yedekle.md).

Kaynak scriptler: `kilik.js`, `ResettingEllemeyinBozulur.js`, `ResettingSword1.js`
