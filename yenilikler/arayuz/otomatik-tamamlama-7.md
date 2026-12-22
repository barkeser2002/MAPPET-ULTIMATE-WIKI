# Script editöründe otomatik tamamlama

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](otomatik-tamamlama-6.md)

## Sınırlar ve dikkat edilecekler

- Tip çıkarımı metinseldir: script çalıştırılmaz, yalnızca yazılan metin okunur. Atama yapılan bir değişkenin tipi, yazılmadan önceki son atamaya göre seçilir. Dallanma ve döngü takip edilmez.
- Tipi bilinmeyen alıcıda (ör. bir fonksiyonun dönüşü) önce en az iki harf gerekir. Liste bu durumda tüm dokümanın metotlarından gelir, Enter ile kabul edilmez, yalnız Tab ile kabul edilir.
- Noktasız öneriler kesin değildir (metinden okunur). Bu yüzden Enter ile kabul edilmez, yalnız Tab ile kabul edilir.
- Dokümandaki bir metot ile çalışma anındaki gerçek metot aynı olmayabilir. Öneri dokümana bağlıdır.
- Dokümandaki indeks ilk kullanımda bir kez hazırlanıp önbelleğe alınır (`DocCompletionIndex.get`).

- Öneri hesabında oluşan bir çalışma zamanı hatası yakalanır ve liste kapanır (`GuiTextEditor.updateCompletions`); editör çalışmaya devam eder.

## Sonradan eklenen: hazır kod kalıpları (v1.2.486) ve ses adları (v1.2.492)

Bu sayfa v1.2.483'e göre yazıldı. v1.2.486 ile tamamlama listesine hazır kod kalıpları (snippet) da girdi: satır başında bir kelime yazınca kalıp önerilir. Örneğin fonksiyonun içinde `delay`, fonksiyonların dışında `ui` yaz. Seçilen kalıp kelimenin yerine girintili satırlar koyar ve ilk doldurulacak yeri seçer; Tab bir sonraki yere geçer, Escape ya da tıklama bitirir. Kalıplar `assets/mappet/snippets.json` dosyasından okunur; belgede olmayan bir metodu çağıran kalıp listeye alınmaz.

v1.2.492 ile `playAudio(` ve `playStaticAudio(` çağrılarının ilk argümanında ses adları da önerilir: yüklenen sesler, URL sesleri, özel ses olayları ve ses klasöründeki dosyalar. Tırnak açıksa yalnız ad, açık değilse ad tırnaklarıyla yazılır. Bu öneriyi de Tab kabul eder.
