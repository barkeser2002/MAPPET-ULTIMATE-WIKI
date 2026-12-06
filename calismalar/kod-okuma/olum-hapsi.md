# Kod okuma K5: Ölüm hapsi (codemandeath.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](olum-hapsi-2.md)

**Düzey:** ileri · **Süre:** 50 dk · **Script:** [codemandeath.js](../../root-scripts/codemandeath/index.md) (380 satır) · **Önce yap:** [İ4](../ileri/tek-dongu.md), [İ6](../ileri/veri-gocu.md), [H9](../hata-avi/bayat-oyuncu.md)

Scriptin başındaki yorum, bir önceki sürümde nelerin yanlış gittiğini sayıyor. Bu, nadir bulunan bir şeydir: hatanın belirtisi ve düzeltmesi aynı dosyada. Önce o listeyi oku, sonra kodda her maddenin karşılığını ara.

## Sorular

1. Script kaç giriş noktasına sahip ve her biri hangi tetikleyiciye bağlanıyor?
2. Başlıktaki "süre sadece oyuncu çevrimiçiyken akar" düzeltmesi kodda nasıl sağlanıyor? Eski sürüm süreyi nasıl tutuyordu?
3. `AKTIF` nesnesi ne tutuyor ve neden state'te değil? Sunucu aniden kapanırsa en çok ne kaybolur?
4. `fark = Math.min(1000, Math.max(0, simdi - h.son))` satırındaki iki sınır hangi durumlar için?
5. Oyuncu hapis noktasında nasıl tutuluyor? Eski sürüm ne yapıyordu ve neden bırakılmış?
6. `h.kimlik` ne işe yarıyor? Hangi durumda iki döngü aynı oyuncu için çalışmaya kalkar?
7. `guvensizOlum` listesi hangi sorunu çözüyor?
8. `sGet` önce sunucu state'ine, sonra oyuncu state'ine bakıyor; `sSet` yalnızca sunucu state'ine yazıyor. Bu neyin göçü?
9. Neredeyse her satır `try` içinde ve `catch` blokları boş. Bu scriptte neden savunulabilir, başka bir scriptte neden kötü bir alışkanlık olur?
