# Rehber: Yeni boyut oluştur

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](yeni-boyut.md) · [sonraki](yeni-boyut-3.md)

## Git ve dön

| Komut | İş |
| --- | --- |
| `/mp dimension tp <oyuncu> <id>` | Oyuncuyu boyutun doğma noktasına ışınlar. Boyut yüklü değilse yükler. |
| `/mp dimension back [oyuncu]` | Oyuncuyu geldiği yere döndürür. |
| `/mp dimension overworld [oyuncu]` | Ana dünyanın doğma noktasına ışınlar. |
| `/mp dimension init <id>` | Kayıtlı boyutu kimseyi göndermeden yükler. |

Dönüş yeri, `tp` oyuncuyu başka bir boyuttan getirdiğinde saklanır. Tek kayıttır ve bir kez kullanılır: ikinci `back` "has no saved return point yet" der. Oyuncu boyutta ölüp yeniden doğarsa bu kayıt silinebilir. `overworld` dönüş yeri saklamaz. [Sinema](../video/video-ekrani-ve-sinema.md) da aynı kaydı kullanır.

Konsolda ve scriptte `back` ile `overworld` için oyuncu adı gerekir.

Boyut panelde kapalıysa (**Etkin** kutusu) ya da oyuncu boyutun **Kara liste** alanındaysa `tp` çalışmaz.
