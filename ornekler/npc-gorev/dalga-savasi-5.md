# Örnek: Dalga savaşı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](dalga-savasi-4.md)

## Kod (devamı)

```javascript
function oku()
{
    var ham = mappet.get("dalga");

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(s)
{
    mappet.set("dalga", s ? JSON.stringify(s) : "");
}
```

## Ayarlar

- `MERKEZ`: savunulan alan. `DOGUSLAR`: düşmanların çıktığı noktalar.
- `DALGALAR`: dalga adı ve `[NPC kimliği, adet]` çiftleri. Adedi 1 olan (reis) oyuncu sayısıyla artmaz.
- `ARA_SN`, `ODUL`.

## Nasıl çalışır, nelere dikkat

- Savaş tek bir JSON kaydıyla yürür; döngü saniyede bir çalışır ve savaş bitince kendini yeniden planlamaz.
- Doğuş noktaları yüklü bölgede olmalı. Yüklü olmayan bölgedeki düşman bulunamaz ve ölmüş sayılır.
- `artik` savaşın ortasında sunucu kapanırsa kalan düşmanları temizler.

## Geliştirme fikirleri

- Dalgalar arasında açılan bir dükkân ekle.
- Köyün ortasına canı olan bir kristal koy; kırılırsa savaş kaybedilsin.

## İlgili sayfalar

[döngü kurma](../../rehberler/zamanlama/dongu-kurma.md) · [ordu yönetimi](../../rehberler/npc/ordu-yonetimi.md) · [NPC çağırma](../../rehberler/npc/npc-cagirma.md) · [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)
