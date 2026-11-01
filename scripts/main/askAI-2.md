# main.js — askAI() (satır 208)

[← main.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](askAI.md)

```javascript
                var body = sc.hasNext() ? sc.next() : "";
                sc.close();

                var dt = (Date.now() - t0);

                if (code !== 200) {
                    pushReply(uuid, "§c[Hata " + code + "] " + shorten(body, 180) + " §8(" + dt + "ms)");
                    return;
                }

                var json = JSON.parse(body);
                var text = "";
                try {
                    text = json.candidates[0].content.parts[0].text;
                } catch (e) {
                    text = "(boş cevap)";
                }
                pushReply(uuid, "§a[AI] §f" + text + " §8(" + dt + "ms)");
            } catch (ex) {
                pushReply(uuid, "§c[Exception] " + ex);
            }
        }
    })).start();
}
```
