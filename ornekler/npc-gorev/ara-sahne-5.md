# Örnek: Ara sahne

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](ara-sahne-4.md)

## Kod (devamı)

```javascript
function oku(ad)
{
    var ham = mappet.get("sahne." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s)
{
    mappet.set("sahne." + ad, JSON.stringify(s));
}
```

## Ayarlar

- `AKTORLER`: NPC kimliği, başlangıç yeri ve yönü.
- `ADIMLAR`: `t` tik; `kamera`, `baslik`, `soz`, `yuru`, `ses`, `efekt`, `kaldir` alanlarından istediklerin.
- `BITIS`: sahnenin süresi. `STATE`: izleyende 1 olan state.

## Nasıl çalışır, nelere dikkat

- Kamera noktası ayak yüksekliğidir, görüntü 1,6 blok yukarıdan gelir.
- Aktörler gerçek NPC'dir, herkes görür. Aynı anda iki kişi izlerse iki takım aktör çıkar; sahneyi kapalı bir odada kur.
- `scheduleScript(ad, 0)` hemen sonraki tikte çalışır. 1 yazılırsa döngü iki tikte bir döner ve sahne iki kat uzar.

## Geliştirme fikirleri

- Kamera noktaları arasında sıçramak yerine [anahtar kare](../../teknikler/anahtar-kare.md) yöntemiyle kaydır.
- Birden çok sahneyi tek scriptte tutmak için `SAHNELER[ad]` tablosu kur.

## İlgili sayfalar

[zaman çizelgesi](../../teknikler/zaman-cizelgesi.md) · [oyuncu yönetme](../../teknikler/oyuncu-yonetme.md) · [dondurma](../../rehberler/hareket/dondurma.md)
