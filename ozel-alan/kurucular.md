# Özel alan: Kurucular için

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](kurucular-2.md)

Sunucunun kurucuları için: sınırları değiştirme, özel scriptleri durdurma, oyuncuların alanlarına bakma ve kilitli depoyu açma. Kurucu, sunucunun sahibidir; tek oyunculu dünyada dünyayı açan kişidir.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

Hepsi soldaki **Özel ayarlar** bölümündedir. Bu bölümü yalnız kurucular görür; Mappet izinleriyle verilmez.

## Sınırları değiştir

| Kart | İçindekiler |
| --- | --- |
| **Dosyalar** | Toplam yer, dosya boyutu, script, HUD ve arayüz sayısı, aynı anda açık HUD |
| **İşlem limiti** | Hesabın saniyedeki süresi, bir tick'teki toplam süre, en kısa zamanlayıcı |
| **Depo ve morph'lar** | Göz sayısı, veri sınırları, morph yedeği sayısı ve boyutu |

Değeri değiştir, **Kaydet** düğmesine bas. Hemen geçerli olur, yeniden başlatma gerekmez. Sınırlar herkes için aynıdır.

- **Varsayılan** bütün sayıları ilk haline getirir. **Sınırsız** iki işlem süresi dışında bütün sınırları kaldırır, o iki süreyi de varsayılana döndürür. İki düğme de sormadan ve **Kaydet** beklemeden uygulanır.
- İki işlem süresi kaldırılamaz, yalnız değiştirilir: hesap başına en çok 1000 ms, tick başına en çok 50 ms. Bir tick'in tamamı 50 ms'dir; tick süresini yükseltmek sunucuyu yavaşlatabilir.
- Depo sınırsız yapılsa da en çok 1000 göz olur.

Varsayılan değerler: [sınırlar](sinirlar-3.md).
