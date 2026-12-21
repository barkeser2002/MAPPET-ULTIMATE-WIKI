# Rehber konusu: Athena UI çizim ekranı

[← Rehberler](../index.md) · [← Master](../../wiki.md)

`mappet.createAthenaUI` ile AthenaRP istemcisinin kendi temasıyla çizdiği ekran. Mappet'in kendi menüsü ([createUI](../arayuz/index.md)) yerine kullanılır: tuval sabit koordinatlarla çizilir ve yazılar ekranı yeniden göndermeden değişir.

Gereksinim: Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ya da üstü. Oyuncuda yoksa `openAthenaUI` `false` döner; bu yüzden [yedek menü](yedek-menu.md) düşünerek yaz.

## Tarifler

- [Kavramlar](kavramlar.md) (2 parça): createUI ile fark, tuval, olaylar, güncelleme, sınırlar
- [İlk Athena menüsü](ilk-menu.md): hasAthenaUI kontrolü, buton, etiket ve handler
- [Kaydırıcı ile ayar](kaydirici.md): slider olayı, değeri okuma ve yazıyı güncelleme
- [Tuş rehberi ve basılı tuş](tus-rehberi.md): key öğesi, tuşu yakma ve söndürme
- [Bağlantı kodları](baglanti.md): link ile komut ya da mesaj göndermek
- [Arka plansız tuval](hud-tuval.md): background(false) ve closable(false)
- [Yedek menü](yedek-menu.md) (2 parça): Athena yoksa createUI ile menü açmak
- [Sık hatalar](sik-hatalar.md): openAthenaUI false, handler çağrılmıyor, yazıda ? çıkıyor

Yöntem imzaları, öğe ayarları ve tuş adları: [Athena UI kopya kâğıdı](../../kopya-kagidi/athena-ui.md) (3 parça).
