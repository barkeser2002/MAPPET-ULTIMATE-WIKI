# Çalışma B12: Sohbete cevap veren script

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sohbete-cevap-2.md)

**Düzey:** başlangıç · **Süre:** 20 dk · **Önce oku:** [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md), [sohbeti değiştirme](../../rehberler/sohbet-ve-komut/sohbeti-degistirme.md)

## Görev

Sohbette sık sorulan sorulara kendiliğinden cevap veren bir script yaz:

- Mesajda "discord" geçiyorsa adresi, "kural" geçiyorsa kuralları nereden okuyacağını yazsın.
- Oyuncunun mesajı sohbette normal görünsün; cevap yalnızca ona gitsin.
- Aynı oyuncuya aynı cevap 30 saniyede en çok bir kez gitsin.

## İpuçları

- Kelime geçiyor mu: `mesaj.indexOf("kural") !== -1`.
- Soruları ve cevapları bir diziye koy; yeni cevap eklemek kod değiştirmesin.
- Cevap mesajdan önce görünmesin istiyorsan 1 tick geciktir.
