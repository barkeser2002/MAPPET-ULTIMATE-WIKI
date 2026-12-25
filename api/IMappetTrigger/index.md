# IMappetTrigger

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Sunucu ayarlarındaki ya da Forge ayarlarındaki tek bir tetik (tetikleyici). `add...` yöntemleri bir JS nesnesi ya da NBT alır.

Her türde geçen alanlar:

- `key` (zorunlu): adımın bu tetikteki adı, en çok 100 karakter. Aynı `key` yeniden eklenince eskisinin yerine geçer
- `frequency`: kaç tetiklenmede bir çalışacağı; yazılmazsa 1
- `temporary`: `true` ise adım dosyaya yazılmaz, sunucu kapanınca unutulur

Yanlış alan adı hata verir; hata geçerli alanları sayar. Panelden eklenen adımların `key` adı yoktur: script onları `list` ile görür, değiştiremez ve silemez.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu sınıf yoktur.

- Nasıl alınır: `c.getServer().getSettings().getTrigger("player_login")`, `getForgeTrigger("...")`
- [Tam örnek](_giris.md)
- Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md) · [Kopya kâğıdı: tetik adımları](../../kopya-kagidi/tetik-adimlari.md)

## Adım ekleme

- [`addScript`](addScript.md): Bir scriptin fonksiyonunu çalıştıran adım ekler
- [`addEvent`](addEvent.md): Bir eventi çalıştıran adım ekler
- [`addDialogue`](addDialogue.md): Oyuncuya diyalog açan adım ekler
- [`addCommand`](addCommand.md): Komut çalıştıran adım ekler
- [`addSound`](addSound.md): Minecraft ses olayı çalan adım ekler
- [`addVoiceAudio`](addVoiceAudio.md): Mappet'in kendi ses motoruyla ses çalan adım ekler
- [`addState`](addState.md): State değiştiren adım ekler
- [`addItem`](addItem.md): Eşya alan ya da veren adım ekler
- [`addMorph`](addMorph.md): Oyuncuyu ya da NPC'yi bir morpha sokan adım ekler
- [`add`](add.md): Türünü `type` alanıyla söylediğin adımı ekler
