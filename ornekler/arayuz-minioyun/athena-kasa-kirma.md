# Örnek: Athena kasa kırma

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](athena-kasa-kirma-2.md)

**Düzey:** orta · **Fonksiyon:** `main`

**Athena UI gerekir:** Mappet 1.3.18 ve üstü, oyuncuda athena-ui 1.6.0 ve üstü. Bkz. [Athena UI rehberi](../../rehberler/athena-arayuz/index.md).

**Tam dosya:** [athena-kasa-kirma.js](../../raw/ornekler/arayuz-minioyun/athena-kasa-kirma.js) (140 satır). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

Mastermind kurallı kilit. Her denemede `+` doğru yerdeki, `o` yanlış yerdeki rakamları sayar. Yedi hakta bulunamazsa alarm çalar.

![Athena kasa kırma taslak çizimi](../../raw/ornekler/arayuz-minioyun/onizleme/athena-kasa-kirma.png)

*Kodun ölçüleriyle yapılmış taslak çizim, oyun görüntüsü değil.*

## Kurulum

- Dosyayı yerine koy: [kurulum](kurulum.md).
- `main` fonksiyonunu kasa bloğunun tıklama tetikleyicisine bağla.
- Ödülü `basarili`, alarmı `basarisiz` fonksiyonunda değiştir.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `HANE`, `RAKAM` | Şifrenin uzunluğu ve en büyük rakamı |
| `HAK` | Deneme sayısı |
| `CEZA_SN` | Son denemeden sonraki bekleme |
| `TEK_SEFER` | Kasayı her oyuncu bir kez açsın |

## Nasıl çalışır

- Şifre sunucuda kalır, oyuncunun ekranına hiç gönderilmez.
- Bekleme her denemede yenilenir. Ekranı kapatıp açmak yeni hak vermez.
- Tekrarlanan rakamlar bir kez eşleşir.
