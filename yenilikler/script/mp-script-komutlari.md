# /mp script komutları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](mp-script-komutlari-2.md)

Sunucuda scriptleri izlemek, hata veren scriptleri görmek, durdurmak, yeniden yüklemek ve test etmek için kullanılan `/mp script` alt komutlarıdır. Sunucu sahibi ve op'lar kullanır; harita yapımcısı da test için `eval` ve `exec` kullanabilir.

## Nasıl kullanılır

- Tüm alt komutlar `/mp script <alt-komut>` biçimindedir.
- Kimlik (`<id>`) scriptin `mappet/scripts/` klasöründeki dosya adıdır, uzantısız. Sekme tamamlama mevcut kimlikleri önerir.
- İzin: ana `/mp` komutu için 2 (`CommandMappet.getRequiredPermissionLevel()`). Alt komutların ayrıca izin tanımı yoktur.
- Durdurma ve hata sayıları bellekte tutulur. Sunucu yeniden başlayınca sıfırlanır ve her script yeniden çalışır.

## Ayarlar ve komutlar

| Komut | Sözdizimi | Ne yapar |
|---|---|---|
| `list` | `/mp script list` | Bütün scriptleri listeler: önce durdurulmuşlar, sonra en çok hata verenler, sonra ada göre. |
| `errors` | `/mp script errors [id]` | `id` yoksa hata veren scriptlerin özetini; `id` varsa o scriptin son 20 hatasını (eskiden yeniye; fonksiyon, satır, mesaj) gösterir. |
| `enable` | `/mp script enable <id>` | Durdurulmuş scripti yeniden çalıştırır ve hata sayısını sıfırlar. Script durdurulmamışsa bilgi mesajı verir. |
| `disable` | `/mp script disable <id>` | Scripti durdurur. Script yoksa hata verir. |
| `reload` | `/mp script reload <id or *>` | Scripti (ya da `*` ile hepsini) diskten yeniden okur, hata sayısını sıfırlar. Durdurulmuş script yeniden yüklenince durdurulmuş kalır ve uyarı verilir. |
| `eval` | `/mp script eval <code...>` | JS kod parçacığını çalıştırır. `c` (IScriptEvent), `s` (özne) ve `mappet` hazırdır. Oyuncu çalıştırdıysa özne o oyuncudur. Konsoldan çalıştırıldıysa özne yoktur (`c.getSubject()` `null` döner), sunucuya `c.getServer()` ile ulaşılır. |
