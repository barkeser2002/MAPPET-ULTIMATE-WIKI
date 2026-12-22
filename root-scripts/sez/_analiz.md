# sez.js — analiz

[← sez.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Sahneler zamanlı olaylardan (`E(tick, fonksiyon)`) oluşur. Kilit sayesinde herkese birden çalıştırılsa da tek kez başlar. Bitince oyuncular eski yerlerine döner.

## Giriş noktaları
- [main()](main.md): finali herkese başlatır.
- [herkes()](herkes.md): `main` ile aynıdır.
- [deneme()](deneme.md): yalnızca çalıştıran kişiye oynatır.
- [iptal()](iptal.md): finali durdurup herkesi geri koyar.
- [sifirla()](sifirla.md): takılı kalan kilidi temizler.

## Ayarlar
- `CONFIG.muaf` (`["OyuncuAdi"]`): Bu oyuncularda ASLA çalışmaz (izlemezler)
- `CONFIG.doomOyuncu` (`"OyuncuAdi"`): God Emperor Doom'u canlandıran oyuncu
- `CONFIG.merkez` (`null`): Örn: {x:0,y:70,z:0}. null = Doom'un / çalıştıranın konumu
- `CONFIG.sahneYuk` (`90`): Evrenin ortasının zeminden yüksekliği
- `CONFIG.cubuk` (`64`): Sinematik siyah bant kalınlığı
- `CONFIG.morphOlcek` (`64`): Oyuncu bedenleri (displayMorph ölçeği)
- `CONFIG.doomOlcek` (`96`): Doom'un ölçeği
- `CONFIG.doomMorph` (`""`): Boşsa Doom oyuncusunun kendi morph'u kullanılır
- `CONFIG.atmosfer` (`true`): Fırtına + gece (bitince eski haline döner)
- `CONFIG.sonundaKick` (`true`): Final sonunda herkesi sunucudan atar
- `CONFIG.kilitSureMs` (`900000`): Takılı kalmış finali kilidi bu süre sonra düşer

## Dikkat
- Final bitince izleyen oyuncular sunucudan atılır (`muaf` listesindekiler hariç). İstemiyorsanız `CONFIG.sonundaKick` değerini `false` yapın; `deneme` ile oynatınca kimse atılmaz.
- `muaf` listesindekiler sinematiği izlemez.
- Karakter adları yayın için değiştirildi.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Hologram: dünyada geçici morph gösterme](../../rehberler/morph/hologram.md)
