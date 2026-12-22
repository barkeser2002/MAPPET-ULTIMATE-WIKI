"""Panel derslerinin hazır dünyaları.

Ders dosyasında `ortam: {"dunya": "demirci"}` yazılınca buradaki blok listesi adımın `bloklar` listesinin başına eklenir.
Blok: [ad, x, y, z] ya da [ad, x, y, z, renk]. Oyuncu x 0.5, z 0.5 noktasında, +z yönüne bakar; yer y 64'tür.
"""


def _dolu(ad, x1, y1, z1, x2, y2, z2, *renk):
    return [[ad, x, y, z, *renk] for x in range(x1, x2 + 1) for y in range(y1, y2 + 1) for z in range(z1, z2 + 1)]


def _ev(x, z, duvar='planks', cati='brick_block', kapi='sol'):
    """5 x 4'lük küçük ev; kapısı oyuncuya bakar."""
    b = []
    for dx in range(5):
        for dz in range(4):
            for y in range(64, 67):
                kenar = dx in (0, 4) or dz in (0, 3)
                bosluk = dz == 0 and (dx == 2 and y < 66 or dx in (1, 3) and y == 65)
                if kenar and not bosluk:
                    b.append([duvar if (dx not in (0, 4) or dz not in (0, 3)) else 'log', x + dx, y, z + dz])
                elif bosluk and dx != 2:
                    b.append(['glass', x + dx, y, z + dz])
            b.append([cati, x + dx, 67, z + dz])
    for dx in range(1, 4):
        b += _dolu(cati, x + dx, 68, z + 1, x + dx, 68, z + 2)
    return b


def demirci():
    """Köy meydanındaki açık demirhane: arkada ocak, önde örs."""
    b = _dolu('gravel', -1, 63, 1, 1, 63, 5) + _dolu('cobblestone', -4, 63, 6, 4, 63, 10)
    for x in (-4, 4):
        for z in (6, 10):
            b += _dolu('log', x, 64, z, x, 66, z)
    b += _dolu('stonebrick', -3, 64, 10, 3, 66, 10) + _dolu('brick_block', -4, 67, 6, 4, 67, 10) + _dolu('brick_block', -3, 68, 7, 3, 68, 9)
    b = [k for k in b if k[1:] not in ([-1, 64, 10], [0, 64, 10], [1, 64, 10], [0, 65, 10])]
    b += [['lit_furnace', -1, 64, 10], ['lit_furnace', 1, 64, 10], ['lava', 0, 64, 10], ['iron_block', 0, 65, 10], ['anvil', -3, 64, 7], ['chest', 3, 64, 9], ['crafting_table', 3, 64, 8],
          ['coal_block', -3, 64, 9], ['hay_block', 6, 64, 8], ['hay_block', 6, 65, 8], ['hay_block', 7, 64, 8], ['fence', -6, 64, 6], ['fence', -7, 64, 6], ['fence', -8, 64, 6], ['torch', -6, 65, 6],
          ['yellow_flower', -2, 64, 3], ['red_flower', 3, 64, 2], ['tallgrass', 4, 64, 3], ['tallgrass', -5, 64, 3], ['glowstone', 0, 67, 6]]
    return b + _ev(8, 12, 'planks', 'hay_block') + _ev(-14, 11, 'stonebrick', 'brick_block')


def meydan():
    """Geniş köy meydanı: ortada kuyu, çevresinde evler. Devriye ve dövüş için boş yer bırakır."""
    b = _dolu('grass_path', -7, 63, 2, 7, 63, 3) + _dolu('grass_path', -7, 63, 11, 7, 63, 12) + _dolu('grass_path', -7, 63, 4, -6, 63, 10) + _dolu('grass_path', 6, 63, 4, 7, 63, 10)
    b += [k for k in _dolu('cobblestone', -1, 64, 6, 1, 64, 8) if k[1] or k[3] != 7] + [['water', 0, 63, 7]]
    for x in (-1, 1):
        b += _dolu('fence', x, 65, 7, x, 66, 7)
    b += _dolu('planks', -1, 67, 6, 1, 67, 8) + [['hay_block', 9, 64, 5], ['hay_block', 9, 64, 6], ['hay_block', 9, 65, 5], ['torch', -4, 64, 7], ['torch', 4, 64, 7], ['yellow_flower', -3, 64, 5], ['red_flower', 3, 64, 9], ['tallgrass', -4, 64, 9], ['tallgrass', 3, 64, 5]]
    return b + _ev(-13, 15, 'planks', 'brick_block') + _ev(-2, 16, 'stonebrick', 'planks') + _ev(9, 14, 'planks', 'hay_block')


DUNYA = {'demirci': demirci, 'meydan': meydan}
