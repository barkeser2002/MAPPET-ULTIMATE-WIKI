# Sözlük

[← Master](../wiki.md)

Parça 4/5 · [önceki](index-3.md) · [sonraki](index-5.md)

## N - S

- **Nabız (heartbeat)**: döngünün her turda yazdığı zaman damgası. Damga eskiyse döngü ölmüştür ve yeniden başlatılır. Bkz. [nabız kontrolü](../rehberler/zamanlama/nabiz-kontrolu.md).
- **Nashorn**: Java 8 ile gelen JavaScript motoru; Mappet scriptlerini o çalıştırır. Bkz. [Nashorn kuralları](../rehberler/temeller/nashorn-kurallari.md).
- **NBT**: Minecraft'ın eşya, varlık ve blok verisini tuttuğu etiketli yapı. Menü verisi de NBT olarak gelir. Bkz. [NBT okuma ve yazma](../rehberler/java/nbt-okuma-yazma.md).
- **NPC**: Mappet panelinde tanımlanan, scriptle çağrılıp yönetilebilen karakter. Bkz. [NPC rehberi](../rehberler/npc/index.md).
- **Olay (event)**: Mappet panelinde düğümlerle kurulan akış. `/mp event trigger` ile başlatılır. Olay nesnesiyle karıştırma. Bkz. [olay tetikleme](../rehberler/sohbet-ve-komut/olay-tetikleme.md).
- **Olay nesnesi (`c`)**: her fonksiyona verilen tek argüman: kim tetikledi, hangi dünyada, hangi değerlerle. Bkz. [olay nesnesi](../kopya-kagidi/olay-nesnesi.md).
- **Özne (subject)**: olayı tetikleyen varlık. `c.getSubject()`. Her zaman oyuncu değildir. Bkz. [script iskeleti](../rehberler/temeller/script-iskeleti.md).
- **Scriptli eşya (scripted item)**: üstündeki tetikleyicilerle komut, morph ya da script çalıştıran eşya. Bkz. [scriptli eşyalar](../rehberler/esya-tetikleyici/index.md).
- **Seçici (selector)**: komutlarda hedefi belirleyen yazım: `@s`, `@p`, `@a[r=10]`. Bkz. [komutlar](../kopya-kagidi/komutlar.md).
- **Sınır kutusu (hitbox)**: varlığın çarpışma ve vurulma hacmi. Bkz. [yarıçap taraması](../rehberler/hedefleme/yaricap-taramasi.md).
- **State**: Mappet'in kalıcı anahtar ve değer deposu. Oyuncunun, NPC'nin ve sunucunun ayrı state'i vardır. Bkz. [state](../kopya-kagidi/state.md).
