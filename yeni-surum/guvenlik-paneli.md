# Yeni sürüm: Güvenlik paneli sekmeleri

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Güvenlik paneli sekmeleri üst çubuğa taşındı: Genel bakış, Kullanıcılar, Yetkiler, Denetim, Sağlık ve Kılavuz. Ekle ve sil düğmeleri yalnızca Kullanıcılar ve Yetkiler sekmelerinde görünür. Yetkiler sekmesinde sağdaki yetki kutuları iki sütunda, başlıklar altında durur.

```text
[Genel bakış] [Kullanıcılar] [Yetkiler] [Denetim] [Sağlık] [Kılavuz]
+----------------+----------------------------------------+
| Kullanıcılar+- | Hızlı roller       Hikâye ve dünya     |
| Ayse           |  [ ] Tüm yetkiler   [x] Diyaloglar     |
| Mehmet         |  [ ] Yönetici       [x] Bölgeler       |
+----------------+----------------------------------------+
```

Maket: Yetkiler sekmesi. Solda kullanıcı listesi, sağda seçilen kullanıcının yetki kutuları.

## Deneme adımları

1. Panelde Güvenlik'i aç. Sekmeler üst çubukta olmalı.
2. Kullanıcılar sekmesinde bir kullanıcı ekle, sonra sil.
3. Yetkiler sekmesine geç. Ekle/sil düğmeleri burada da görünür. Sütunların yan yana durup durmadığına ve dar ekranda taşmadığına bak.
4. Denetim ya da Sağlık sekmesine geç. Ekle/sil düğmelerinin orada görünmediğini doğrula.

## Enforce kipi

Script hapsi (`ScriptSandbox`) ve komut filtresi (`CommandGuard`) varsayılan olarak `enforce` kipindedir, yani engeller. Kipli öteki anahtarlar `log` kipindedir, yani yalnızca kaydeder. Değiştirmek istersen sunucu konsolunda `/mp security set <anahtar> enforce` kullanılır; değer yazmazsan şimdiki kipi gösterir. `ScriptSandbox` yeniden başlatma ister. Tam liste: [sertleştirme ayarları](../yenilikler/paket-guvenlik/sertlestirme-2.md). Bu komut yalnızca konsoldan çalışır ve kararı sunucu sahibi verir.
