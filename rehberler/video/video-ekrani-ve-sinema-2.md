# Rehber: Video ekranı ve sinema

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](video-ekrani-ve-sinema.md) · [sonraki](video-ekrani-ve-sinema-3.md)

Ses, mesafenin ilk üçte birinde tamdır, sonra azalarak biter. Sunucu yeniden başlayınca film kaldığı yerden sürer.

## Bloğu komutla yönet

| Komut | İş |
| --- | --- |
| `/mp video <x> <y> <z> play <link ya da ad>` | Linki ya da Videolar sekmesindeki kaydı oynatır. |
| `/mp video <x> <y> <z> stop` | Durdurur. |
| `/mp video <x> <y> <z> pause`, `resume` | Duraklatır, sürdürür. |
| `/mp video <x> <y> <z> seek <saniye>` | O saniyeye atlar. |

Koordinat bloğun yeridir, `~` kullanılabilir. Komut, yazanın bulunduğu boyutta çalışır ve bloğun çevresi yüklü olmalıdır. O yerde ekran yoksa ya da link açılamaz türdense hata yazar. Komut başarılı olunca mesaj yazmaz. Oynayan film yokken `pause`, `resume` ve `seek` de sessizce hiçbir şey yapmaz.

Aynı satırı scriptten `c.executeCommand("/mp video 100 65 -20 play tanitim")` diye çalıştırabilirsin. Script olayı hangi boyuttaysa ekran da orada aranır.

## Sinemaya giriş ve çıkış

| Yazım | Kim için |
| --- | --- |
| `/cinema`, `/sinema` | Bütün oyuncular. Yalnız oyuncu sohbete yazınca çalışır. |
| `/cinema leave`, `/sinema çık` | Çıkmak isteyen oyuncu. |
| `/mp cinema [oyuncu]` | `/mp` yetkisi olanlar, konsol ve script. Konsolda ve scriptte oyuncu adı gerekir. |
| `/mp cinema <oyuncu> leave` | Oyuncuyu çıkarır. Oyuncu adı `leave` sözünden önce yazılır. |

Çıkan oyuncu geldiği yere döner. Dönüş yeri kayıtlı değilse ana dünyanın doğma noktasına gider.

Oyuncular arasındaki bir dövüşten sonra 15 saniye sinemaya girilmez. Vuran da vurulan da bekler.
