# trol.js — trolUygula() (satır 633)

[← trol.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](trolUygula.md) · [sonraki](trolUygula-3.md)

```javascript
                q.addMotion(dx / m * 1.8, 0.6, dz / m * 1.8);
                dusmeKorumasi(c, ad, 8);
                break;

            case "yanima":
                isinla(c, ad, pAd);
                break;

            case "ona":
                isinla(c, pAd, ad);
                break;

            // ----- GÖRÜNTÜ -----
            case "kor":      efekt(c, ad, "blindness", 8, 0); break;
            case "bulanti":  efekt(c, ad, "nausea", 10, 4); break;
            case "parlat":   efekt(c, ad, "glowing", 15, 0); break;
            case "gorunmez": efekt(c, ad, "invisibility", 15, 0); break;

            case "sarsinti":
                dongu(c, p, q, 12, 1, function (qq, i)
                {
                    var r = qq.getRotations();

                    qq.setRotations(r.x + (Math.random() - 0.5) * 12, r.y + (Math.random() - 0.5) * 12, r.z + (Math.random() - 0.5) * 12);
                });
                break;

            case "kamera":
                dongu(c, p, q, 40, 1, function (qq, i)
                {
                    var r = qq.getRotations();

                    qq.setRotations(r.x, r.y + 18, r.z + 18);
                });
                break;

            // ----- MESAJ -----
            case "sahteop":
                q.send("§7§o[Server: Opped " + ad + "]");
                q.send("§e§oYou are now op!");
                break;

            case "sahteban":
                titleGonder(c, ad, "Hile Tespit Edildi!", "dark_red", "5 saniye içinde banlanacaksın", "red");
                q.send("§c[AntiCheat] §fŞüpheli hareket tespit edildi. Hesabın incelemeye alındı.");
                break;
```
