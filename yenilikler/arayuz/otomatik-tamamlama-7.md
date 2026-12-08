# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](otomatik-tamamlama-6.md)

- Öneri hesabında oluşan bir çalışma zamanı hatası yakalanır ve liste kapanır (`GuiTextEditor.updateCompletions`); editör çalışmaya devam eder.

## Sonradan eklenen: hazır kod kalıpları (v1.2.484)

Bu sayfa v1.2.483'e göre yazıldı. v1.2.484 ile tamamlama listesine hazır kod kalıpları (snippet) da girdi: satır başında `delay` ya da `ui` gibi bir kelime yazınca kalıp önerilir. Seçilen kalıp kelimenin yerine girintili satırlar koyar ve ilk doldurulacak yeri seçer; Tab bir sonraki yere geçer, Escape ya da tıklama bitirir. Kalıplar `assets/mappet/snippets.json` dosyasından okunur; belgede olmayan bir metodu çağıran kalıp listeye alınmaz.
