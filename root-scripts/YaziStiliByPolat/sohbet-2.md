# YaziStiliByPolat.js — sohbet() (satır 229)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sohbet.md)

```javascript
            if (stil === "303")
            {
                c.executeCommand("/title " + o.getName() + " times 5 50 15");
                c.executeCommand("/title " + o.getName() + " subtitle {\"text\":\"\"}");
                c.executeCommand("/title " + o.getName() + " title {\"text\":\"" + jsonKacis(msg) + "\",\"color\":\"dark_red\"}");
            }
            else
            {
                o.send("§f" + msg);   // sade beyaz, kalin degil
            }
        }
        catch (e3) {}
    }
}
```
