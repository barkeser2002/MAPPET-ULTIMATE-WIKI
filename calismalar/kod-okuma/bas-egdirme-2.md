# Kod okuma K8: Baş eğdirme (Obey.js ve UnObey.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](bas-egdirme.md) · [sonraki](bas-egdirme-3.md)

## Cevaplar

1. 0'dan 90'a beşer beşer 18 adım. Kodda adımlar arası 2 tick yazar, ama [içeriden zamanlanan süreye bir tick eklenir](../../kopya-kagidi/zamanlama-2.md): ilk ara 2, sonrakiler 3 tick'tir. Toplam 50 tick, yani 2,5 saniye. Bir sonraki turda `else` dalı son konumu kilitler ve Mappet olayını tetikler.
2. Her adım `tick` fonksiyonunun **yeni** bir çağrısıdır; içindeki değişkenler çağrı bitince silinir. Bir yerden okunmaları gerekir. Yazı olarak saklamak zorunlu değil: `setNumber` ve `getNumber` aynı işi `parseFloat` olmadan yapardı.
3. Bu biçimde çağrılan fonksiyon yalnızca verilen argümanları alır, olay nesnesi kendiliğinden gelmez. `tick(c)` olay beklediği için elle geçirilmiştir, bkz. [scriptten script çağırma](../../rehberler/sohbet-ve-komut/scriptten-script-cagirma.md).
4. `main` çalışır, oyuncu kilitlenir, ama `executeScript` eski adı arar ve `tick` bulunmaz: baş eğilmez, oyuncu olduğu yerde kalır. Dosya adını koda yazmak böyle kırılgandır. Aynı dosyadaki fonksiyon için `tick(c)` ve `c.scheduleScript("tick", 2)` yeterlidir.
5. Baş bir anda ufka (5 dereceye) atlar, sonra yavaşça iner. Script mevcut `pitch` değerinden değil sıfırdan başlıyor.
6. UnObey kilitleri açar ve `obey_pitch` değerini 0 yapar. Zamanlanmış `tick` ise beklemektedir. Çalışınca 0'ı görür, `0 < 90` der ve baş eğmeye **baştan** başlar; bakışı yeniden kilitler. Konum kilidi açık kaldığı için oyuncu yürür ama yere bakar. Çözme işlemi döngüye "dur" diyemiyor, yalnızca sayıyı sıfırlıyor.
7. İkinci `main` açıyı sıfırlar, baş yukarı sıçrar. Artık iki döngü aynı sayıyı artırır: baş iki kat hızlı iner ve olay iki kez tetiklenir.
