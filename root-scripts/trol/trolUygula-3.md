# trol.js — trolUygula() (satır 633)

[← trol.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](trolUygula-2.md) · [sonraki](trolUygula-4.md)

```javascript
            case "kapanma":
                titleGonder(c, ad, "Sunucu 10 saniye içinde kapanıyor!", "red", "Lütfen oyunu kaydedin", "yellow");
                q.send("§c[Server] §fSunucu 10 saniye içinde yeniden başlatılacak.");
                break;

            case "korku":
                titleGonder(c, ad, "ARKANA BAK", "dark_red");
                sesCal(c, q, ad, "entity.zombie.ambient");
                break;

            // ----- EĞLENCE -----
            case "havai":
                parcacik(c, q, ad, "fireworksSpark", 1, 1, 1, 0.2, 200, 1.5);
                sesCal(c, q, ad, "entity.firework.large_blast");
                sesCal(c, q, ad, "entity.firework.twinkle");
                break;

            case "kalp":
                parcacik(c, q, ad, "heart", 0.8, 0.8, 0.8, 0, 30, 1.2);
                break;

            case "nota":
                parcacik(c, q, ad, "note", 0.8, 0.8, 0.8, 1, 25, 1.2);
                break;

            case "yildirim":
                sesCal(c, q, ad, "entity.lightning.thunder");
                parcacik(c, q, ad, "explode", 0.3, 1, 0.3, 0.1, 40, 1);
                break;

            case "slot":
                dongu(c, p, q, 50, 4, function (qq, i)
                {
                    qq.setHotbarIndex(Math.floor(Math.random() * 9));
                });
                break;

            case "ates":
                dongu(c, p, q, 12, 5, function (qq, i)
                {
                    parcacik(c, qq, ad, "flame", 0.3, 0.5, 0.3, 0.02, 25, 0.8);
                });
                break;

            default:
                durumYaz(ctx, "Bilinmeyen trol: " + k, false);

                return;
        }
    }
```
