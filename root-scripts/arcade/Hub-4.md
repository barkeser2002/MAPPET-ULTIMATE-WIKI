# arcade.js — Hub (satır 245)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](Hub-3.md)

```javascript
        var root = ui.getCurrent();

        root.keybind(2, "g1", "Breakout");
        root.keybind(3, "g2", "Tetris");
        root.keybind(4, "g3", "2048");
        root.keybind(5, "g4", "Satran\u00e7");

        p.openUI(ui);
    }

    function input(c, p, ctx, key, last)
    {
        var id = key.length > 0 ? key : last;

        for (var i = 0; i < GAMES.length; i++)
        {
            if (GAMES[i].key === id)
            {
                openGame(c, p, GAMES[i].id);

                return;
            }
        }
    }

    return { open: open, input: input, period: 0 };
})();
```
