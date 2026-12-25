# Sözlük

[← Master](../wiki.md)

Parça 12/16 · [önceki](index-11.md) · [sonraki](index-13.md)

## O - R

- **Olay (event)**: Mappet panelinde düğümlerle kurulan akış. `/mp event trigger` ile başlatılır. Olay nesnesiyle karıştırma. Bkz. [olay tetikleme](../rehberler/sohbet-ve-komut/olay-tetikleme.md).
- **Olay nesnesi (`c`)**: her fonksiyona verilen tek argüman: kim tetikledi, hangi dünyada, hangi değerlerle. Bkz. [olay nesnesi](../kopya-kagidi/olay-nesnesi.md).
- **Özel alan**: oyuncunun kendi scriptlerini, HUD'larını, arayüzlerini ve eşya deposunu tuttuğu yer; `O` tuşuyla açılır (Mappet 1.3.38 ve üstü). Bkz. [özel alan](../ozel-alan/index.md).
- **Özne (subject)**: olayı tetikleyen varlık. `c.getSubject()`. Her zaman oyuncu değildir. Bkz. [script iskeleti](../rehberler/temeller/script-iskeleti.md).
- **Özyineleme (recursion)**: fonksiyonun kendini çağırması. Bitiş koşulu yoksa çağrı yığını taşar. Kendini `scheduleScript` ile çağıran döngü özyineleme değildir, çünkü önceki çağrı bitmiş olur. Bkz. [tick döngüsü](../teknikler/tick-dongusu.md).
- **Parçacık (particle)**: duman, alev, kalp gibi yalnızca görüntü olan efekt. `world.spawnParticles` ile çıkarılır, oyunu etkilemez. Bkz. [parçacık temelleri](../rehberler/efektler/parcacik-temelleri.md).
- **REPL**: yazılan tek satırı hemen çalıştıran deneme satırı; Mappet panelinde ve `/mp script eval` komutunda bulunur. Bir yöntemin ne döndürdüğüne bakmanın en hızlı yolu. Bkz. [komutlar](../kopya-kagidi/komutlar.md).
