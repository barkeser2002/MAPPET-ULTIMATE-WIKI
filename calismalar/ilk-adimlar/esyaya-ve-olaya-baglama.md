# İlk adım A10: Eşyaya ve olaya bağlama

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](esyaya-ve-olaya-baglama-2.md)

**Süre:** 20 dk · **Önceki:** [A9](hatirlama.md) · **Sonraki:** [A11](bekletme.md)

Şimdiye kadar scripti sen çalıştırdın. Oyuncuların komut yazması gerekmez; script bir **tetikleyiciye** bağlanır ve o şey olunca kendiliğinden çalışır.

## Eşyaya bağla

1. Eline bir çubuk al.
2. Tuş ayarlarında Mappet bölümündeki **scriptli eşya düzenleyicisi** tuşuna bas.
3. Sağ tık tetikleyicilerinden `InteractWithAir` (havaya tıklama) içine bir **script** bloğu ekle.
4. Script adı olarak `ilk` yaz ya da listeden seç. Fonksiyon alanını boş bırak; `main` çalışır.
5. Aynısını `InteractWithBlock` ve `InteractWithEntity` için de yap. Yalnızca ilkini doldurursan eşya yere bakarken çalışmaz ([hata avı H12](../hata-avi/sadece-havaya.md)).

Kapat ve sağ tıkla. Ayrıntı: [scripti eşyaya bağlama](../../rehberler/esya-tetikleyici/scripti-baglama.md).

## Sunucu olayına bağla

Oyuncu girince, sohbete yazınca, blok kırınca çalışan tetikleyiciler panelin **Sunucu ayarları** (Server settings) bölümündedir. Listeden olayı seç, script bloğu ekle, script adını yaz.

`player_login` tetikleyicisine bağlanacak bir karşılama:

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    c.send("§e" + p.getName() + " §7sunucuya katıldı.");
    p.sendTitle("§6Hoş geldin!");
}
```

Kod, elle çalıştırdığından farklı değil. Yalnızca `c.getSubject()` artık "komutu yazan" değil, "sunucuya giren" kişidir.

## Olayın getirdiği bilgi

Bazı tetikleyiciler yanında bilgi getirir. Sohbet tetikleyicisi yazılan mesajı, blok kırma tetikleyicisi bloğun adını ve yerini verir. Bunlar `c.getValue("ad")` ile okunur.
