# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](zamanlama-3.md) · [sonraki](zamanlama-5.md)

- `scripts.max_scheduled`: 0 sınırsızdır. Bir script aynı oyuncu için bu sayıdan fazla bekleyen iş zamanlarsa hata alır. Ayar, `scripts` kategorisinde `max_scheduled` anahtarıdır (`Mappet.java`, `scriptsMaxScheduled`).
- `scripts.cancel_scheduled_on_logout`: açıksa oyuncu çıkınca, o oyuncu için çalışacak bekleyen işler silinir. Oyuncusuz (sunucu) işler silinmez. (`Mappet.java`, `scriptsCancelScheduledOnLogout`; uygulama `EventHandler.java`, çıkış olayında `removeByOwner`.)

- `events.max_queued_executions`: tüm olay ve zamanlanmış iş kuyruğunun genel sınırı. Dolunca yeni iş eklenmez; `scheduleScript` bu durumda `0` döner ve sunucu günlüğüne uyarı yazılır.

Komut: bu bölümde yeni bir komut yoktur.
