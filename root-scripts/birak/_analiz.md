# birak.js — analiz

[← birak.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Sohbet tetikleyicisine gelen mesaj okunur. Komut eşleşirse belirli adı taşıyan NPC'ler bulunur, hedefleri silinir ve korunan oyuncuyu izlemeye geçerler.

## Giriş noktaları
- [main()](main.md): sohbet tetikleyicisi.

## Ayarlar
- `SOLDIER_NAME` (`"Entity"`): koruma NPC'lerinin oyun ici gorunen ismi

## Dikkat
- Script gelen her mesajı iptal eder. Komut olmayan mesajların da görünmesi için `c.cancel()` satırını komut koşullarının içine taşıyın.
- Korumayı yürüten ayrı bir tick scripti gerektirir; o script bu dosyada yoktur.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Geçici bellek: mappet.set ve mappet.get](../../rehberler/veri-saklama/gecici-bellek.md)
- [Sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)
- [NPC davranışını ayarlama](../../rehberler/npc/npc-davranis.md)
- [Koruma NPC'lerini sohbetten yönetme](../../rehberler/npc/koruma-komutlari.md)
