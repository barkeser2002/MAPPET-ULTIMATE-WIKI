# PolatElleme.js — analiz

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Açıldığı andaki morph'un "Settings" kısmı kaydedilir. Oyuncu başka bir morph'a geçince görünüş yenisinden, ayarlar kaydedilenden alınır. Kapatınca döngü durur; üzerindeki morph taşınan ayarlarla kalır, bir morph yeniden seçilince onun kendi ayarları geçerli olur.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.
- [dongu()](dongu.md): morph değişimini izleyen döngü.

## Ayarlar
- `YETKILILER` (`["oyuncuadi"]`): Sadece bu isimler (küçük harf)
- `KONTROL_TICK` (`2`): Morph değişimi kontrol sıklığı (tick)
- `CAN_DUZELT_TICK` (`3`): Değişimden sonra canı kaç tick boyunca düzelt
- `K_AKTIF` (`"msabit_aktif"`): Oyuncu state: 1 = açık
- `K_LOOP` (`"msabit_loop"`): Oyuncu state: döngü kimliği
- `K_SON` (`"msabit_son"`): Oyuncu state: art arda basma engeli

## Dikkat
- Anlık ve en yüksek can, Mappet API'si yerine oyunun kendi fonksiyonlarıyla okunup yazılır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Minecraft nesnelerine doğrudan erişim](../../rehberler/java/minecraft-nesneleri.md)
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
