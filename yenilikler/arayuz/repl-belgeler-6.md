# Script REPL, kütüphane ve belge pencereleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](repl-belgeler-5.md) · [sonraki](repl-belgeler-7.md)

## Ayarlar ve komutlar

| Ayar (McLib ekranındaki yol) | Tür | Varsayılan | Taraf | Ne yapar |
|---|---|---|---|---|
| `script_editor.completion` | boolean | `true` | istemci | Otomatik tamamlamayı açar. |
| `script_editor.docs_new_structure` | boolean | `false` | istemci | Belge ağacında Entities/NBT/Items/Blocks alt gruplarını açar. Belge penceresi bu oturumda bir kez açıldıysa değişiklik ancak oyun yeniden başlayınca görünür. |
| `script_editor.sounds` | boolean | `true` | istemci | Yazma sesleri; REPL'in yazı alanında da geçerlidir. |
| `gui.new_look` | boolean | `true` | istemci | Yeni görünüm; REPL, kütüphane ve belge pencerelerinin çizimini de etkiler. |

`script_editor` kategorisindeki ayarların hepsi istemci ayarıdır; her oyuncu kendi oyununda seçer.

REPL'in sunucu tarafı: `PacketRepl`, sunucuda `ServerHandlerRepl` ile işlenir. Sadece `SecurityPermission.SCRIPTS` yetkisi olan oyuncular çalıştırabilir; reddedilirse denetim kaydı düşer. Komut çalıştırıldığında denetim kaydı "Executed REPL code." olarak yazılır.
