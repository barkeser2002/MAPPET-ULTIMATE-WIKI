# Rehber: Yeni boyut oluştur

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](yeni-boyut-2.md)

Arena, zindan ya da rüya dünyası için ayrı bir boyut kurarsın, oyuncuyu oraya gönderir, sonra geldiği yere döndürürsün. Boyut tek komutla açılır, sunucuyu yeniden başlatman gerekmez.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## En kısa yol

```
/mp dimension create arena
/mp dimension tp @p arena
/mp dimension back
```

İlk satır `arena` adında boş bir dünya kurar, ikincisi en yakın oyuncuyu oraya ışınlar, üçüncüsü seni geldiğin yere döndürür.

## Boyut kur

```
/mp dimension create <id> [void|flat|overworld|layered]
```

| Tür | Panelde | Ne olur |
| --- | --- | --- |
| `void` | **Boşluk** | Boş dünya. 5 × 5 taş bir platformda doğarsın. Tür yazmazsan bu seçilir. |
| `flat` | **Düz** | Düz dünya. Platform konmaz. |
| `overworld` | **Ana dünya** | Normal arazi. Doğma noktasına platform konur. |
| `layered` | **Katmanlı** | Blokları ve yüksekliği panelden ayarlanan basit arazi. |

Kurallar:

- `<id>` içinde yalnız İngilizce harf, rakam, `_` ve `-` olur; en çok 48 karakterdir. Boşluk ve Türkçe harf kabul edilmez.
- Aynı adda bir boyut varsa komut "adında bir dünya zaten var" der ve hiçbir şeyi değiştirmez.
- Oyuncunun `/mp` yetkisinin yanında güvenlik panelindeki **Boyutlar** izni de gerekir. Eksikse "Bunun için Boyutlar iznine ihtiyacın var" yazar.

Boyut hemen açılır. Sunucu yeniden başlayınca kayıt durur; biri oraya ilk gidişinde kendiliğinden yüklenir.
