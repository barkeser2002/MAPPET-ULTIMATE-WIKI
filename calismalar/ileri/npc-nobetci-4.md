# Çalışma İ5: Nöbetçi NPC

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](npc-nobetci-3.md) · [sonraki](npc-nobetci-5.md)

## Neden böyle

- Doğruluğun kaynağı state'teki `nobetci_id`. Eşya, döngü ve hasar tetikleyicisi birbirini tanımaz; üçü de bu kayda bakar. Kayıt silinince döngü bir sonraki turunda NPC'yi kaldırır, ayrıca haber vermek gerekmez.
- Döngü kimliği kapanışta taşır ve her turda kayıtla karşılaştırır. Oyuncu nöbetçiyi gönderip hemen yenisini çağırırsa eski döngü kendi kimliğinin artık kayıtlı olmadığını görür, eski NPC'yi kaldırır ve biter; yeni nöbetçiye dokunmaz.
- `omur` dört durumu ayırır: NPC yok, kayıt yok, süre doldu, her şey yolunda. İlk üçünde yeniden zamanlamadan çıkar. Sıra önemlidir: NPC yoksa üzerinde yöntem çağrılmaz.
- `hasar` çok sık çalışan bir tetikleyicidedir. Nöbetçisi olmayan oyuncu tek bir `has` sorgusuyla elenir; `getEntity` araması yalnızca nöbetçisi olanlar için yapılır.
- Hedef öldüğünde ya da hedef yanlışlıkla sahibi olduğunda döngü hedefi siler. `setTarget` kalıcıdır; kendiliğinden bırakmaz.

## Bağlama

- `main`: eşyanın sağ tık tetikleyicilerine.
- `hasar`: sunucu ayarlarında `entity_damaged` tetikleyicisine, fonksiyon adı `hasar`.
