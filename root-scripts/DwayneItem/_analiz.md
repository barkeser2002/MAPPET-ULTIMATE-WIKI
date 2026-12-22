# DwayneItem.js — analiz

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Üç adımlı çalışır: ilk kullanımda hedefin envanteri panelde açılır ve tıklanan eşya kaydedilir; ikinci kullanımda hedefin görünümünde, elinde o eşya olan bir NPC çıkar; sonra döngü başa döner. SHIFT basılıyken çalıştırmak seçimi siler.

## Giriş noktaları
- [main()](main.md): duruma göre envanter panelini açar ya da NPC getirir.
- [handler()](handler.md): slot tıklamalarını işler.

## Ayarlar
Dosyada açıklamalı 15 ayar var; ilk 14 tanesi:
- `NPC_ID` (`"npcpolat2"`): Mappet NPC panelindeki NPC ID
- `TARAMA_MESAFE` (`15`): bakılan oyuncuyu en fazla kaç blok uzaktan seçebilirsin
- `NPC_MESAFE` (`2.5`): NPC senin kaç blok önünde doğsun
- `NPC_ISMI_GOSTER` (`true`): true: NPC'nin ismi, görünümünü aldığı oyuncunun ismi olur
- `SLOT_BOYUT` (`20`): slot kutusunun boyutu (piksel)
- `SLOT_ARALIK` (`22`): iki slot arası (piksel)
- `DEBUG` (`false`): true: olum izleme durumunu ve yere birakma sonucunu sana yazar (sadece test icin)
- `CIFT_ENGEL_MS` (`3000`): ayni esya bu sureden kisa surede tekrar dusurulmez
- `IZLEME_SURE_MS` (`30 * 60 * 1000`): NPC'nin olumu bu sureden sonra artik izlenmez
- `IZLEME_TICK` (`5`): olum kontrolu kac tick'te bir
- `K_ESYA` (`"ienpc_esya"`): OYUNCU state: seçilen eşya (SNBT)
- `K_ESYAAD` (`"ienpc_esya_ad"`): OYUNCU state: seçilen eşyanın adı (mesaj için)
- `K_HEDEF` (`"ienpc_hedef"`): OYUNCU state: görünümü alınacak oyuncunun adı
- `K_MORPH` (`"ienpc_morph"`): OYUNCU state: o oyuncunun seçim anındaki morph'u (SNBT, yoksa "")

## Dikkat
- `NPC_ID` değerindeki NPC, Mappet NPC panelinde önceden oluşturulmuş olmalıdır.
- Hedefin morph'u okunamazsa görünüm `YEDEK_SKIN` adresinden alınır.
