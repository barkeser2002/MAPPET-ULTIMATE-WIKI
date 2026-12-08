# Yeni sürüm: Yeni arayüz (Stil A)

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](arayuz-2.md)

Eski simge şeridi yerine sol tarafta metinli gezinme gelir. Paneller aynı sırayla kayıtlıdır, bu yüzden numpad kısayolların değişmez. Üstte ince bir yol çubuğu vardır: panelin adı, kayıt durumu ve Kaydet düğmesi.

```text
+-------------------+----------------------------------------+
| İÇERİK            | Bölgeler / spawn / Ana alan            |
|   Görevler        |                  Kaydedildi  [Kaydet]  |
|   Diyaloglar      +-------------+--------------------------+
|   NPC'ler         | spawn       | +- Bölge ayarları -----+ |
| MANTIK            | arena_giris | |                      | |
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
| GÖRSEL | Arayüzler, HUD sahneleri, Sesler, Dokular, Modeller |
| SUNUCU | Sunucu ayarları, Boyutlar, Loglar, Güvenlik |
