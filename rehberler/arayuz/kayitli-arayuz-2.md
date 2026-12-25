# Rehber: Arayüzü kaydet, adıyla aç

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](kayitli-arayuz.md) · [sonraki](kayitli-arayuz-3.md)

- `mappet.getUI(ad)` kayıt yoksa `null` döner. `openUI(null)` hata vermez, menü sessizce açılmaz; bu yüzden önce sına.
- Bu kod herhangi bir scriptte durabilir. Düğmeye basılınca yine `market` scriptinin `tikla` fonksiyonu çalışır.
- `openUI` bir kişiye menü açar. Scripti çalıştıran oyuncu değilse (konsol, `server_load`) `c.getSubject()` boştur.

## Bağlı script ve fonksiyonu panelden değiştirme

**Arayüzler** panelinde menüyü aç, listeden **Arayüz kökü** satırını seç. Özellikler arasındaki "Bu arayüzü yöneten script ve fonksiyon" alanında kayıtlı adlar durur; oradan değişir. Panelde sıfırdan çizdiğin bir menüye de böyle script bağlayabilirsin.

Scripti ya da fonksiyonu yeniden adlandırırsan menüdeki ad kendiliğinden değişmez. Kurulum scriptini yeni adla yeniden çalıştır ya da alanı panelden düzelt.

## Düğmeye basınca hangi kod çalışır

Kayıtlı menüde bir bileşene üç ayrı şey bağlanabilir. Bu sırayla çalışırlar:

1. Bileşenin panelde kurulmuş tetiği.
2. Bileşene panelde yazılmış JS kodu.
3. Menünün bağlı scripti ve fonksiyonu.

Önceki basamak olayı iptal ederse sonrakiler çalışmaz. Aynı işi iki yere yazma; iki kez olur. `createUI` ile kurup kaydettiğin menüde yalnız üçüncüsü vardır; ilk ikisi panelde eklenir.

Bağlı fonksiyon menü kapanınca da çağrılır. Kapanışta `isClosed()` doğru olur; ayrıntısı [kapanışı yakalama](kapanis-ve-ayarlar.md) sayfasında.
