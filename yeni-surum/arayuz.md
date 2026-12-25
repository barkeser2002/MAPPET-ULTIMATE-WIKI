# Yeni sürüm: Yeni arayüz (Stil A)

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](arayuz-2.md)

Eski simge şeridi yerine sol tarafta metinli gezinme gelir. Paneller aynı sırayla kayıtlıdır, bu yüzden numpad kısayolların değişmez. Üstte ince bir yol çubuğu vardır: panelin adı, seçili içerik, kayıt durumu ve Kaydet düğmesi. Koşul modelleri, Bölgeler, Sesler, Dokular, Modeller, Sunucu ayarları ve Loglar panellerinin çubuğunda Kaydet düğmesi yoktur.

```text
+-------------------+-------------+--------------------------+
| İÇERİK            | v koy       | Görevler / koy / odun    |
|   Görevler        |     kuyu    |    Kaydedildi  [Kaydet]  |
|   Diyaloglar      |     odun    +--------------------------+
|   NPC'ler         | giris       | +- Hedefler -----------+ |
| MANTIK            |             | |                      | |
|   Scriptler       |             | +----------------------+ |
|   Bölgeler        |             |                          |
| GÖRSEL            |             |                          |
| SUNUCU            |             |                          |
+-------------------+-------------+--------------------------+
```

Maket: sol gezinme, üstte yol çubuğu ve Kaydet, ortada düzenleyici kartlar.

Gezinmenin grupları ve sırası:

| Grup | Paneller |
|---|---|
| İÇERİK | Görevler, Görev zincirleri, Diyaloglar, NPC'ler, Fraksiyonlar, Üretim masaları |
| MANTIK | Olaylar, Fonksiyonlar, Koşul modelleri, Scriptler, Bölgeler |
| GÖRSEL | Arayüzler, HUD sahneleri, Videolar (1.3.38), Sesler, Dokular, Modeller |
| SUNUCU | Sunucu ayarları, Boyutlar, Loglar, Güvenlik |
