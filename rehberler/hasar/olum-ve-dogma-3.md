# Rehber: Ölüm ve yeniden doğma akışı

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](olum-ve-dogma-2.md)

Serbest bırakma: dönüş noktasına ışınla, kayıtları temizle, körlüğü ve başlığı kaldır.

```javascript
function serbestBirak(c, p)
{
    var st = c.getServer().getStates();
    var id = p.getUniqueId();
    var k = String(st.getString("hapis_don." + id)).split(",");

    st.reset("hapis_kalan." + id);
    st.reset("hapis_don." + id);

    if (k.length >= 3) p.setPosition(Number(k[0]), Number(k[1]), Number(k[2]));

    p.setMotion(0, 0, 0);
    p.setFallDistance(0);
    p.removePotion(mappet.getPotion("blindness"));
    p.sendTitleDurations(0, 1, 0);
    p.sendTitle(" ");
}
```

Dikkat edilecekler:

- Tetikleyicilerin hepsi bağlanmazsa akış kopar. Scriptin başına hangi işlevin hangi tetikleyiciye bağlanacağını yorum olarak yaz.
- Yöneticiler için çıkarma komutu bulundur: `/mp script exec <oyuncu> <script> iptal`.
- Hapis sırasında oyuncunun konumunu sabit tutmak için bkz. [dondurma](../hareket/dondurma.md); körlük için [iksir etkileri](../efektler/iksir-etkileri.md).
- Ölümde eşyaları korumak için bkz. [eşya kaydetme](../envanter/esya-kaydetme.md).

Kaynak scriptler: [`codemandeath.js`](../../root-scripts/codemandeath/index.md)
