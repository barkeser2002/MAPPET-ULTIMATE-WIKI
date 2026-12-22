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



def kale():
    """Kale kapısı: z 5'te taş duvar, ortasında 3 x 3 demir parmaklık (x -1..1, y 64..66), arkasında avlu."""
    b = _dolu('gravel', -1, 63, 1, 1, 63, 12) + _dolu('stonebrick', -8, 64, 5, -2, 66, 5) + _dolu('stonebrick', 2, 64, 5, 8, 66, 5) + _dolu('stonebrick', -2, 67, 5, 2, 67, 5) + _dolu('iron_bars', -1, 64, 5, 1, 66, 5)
    for x in (-8, -6, -4, -2, 0, 2, 4, 6, 8):
        b.append(['stonebrick', x, 67 if abs(x) > 2 else 68, 5])
    return b + [['torch', -2, 64, 4], ['torch', 2, 64, 4], ['hay_block', -4, 64, 9], ['hay_block', -4, 64, 10], ['hay_block', -4, 65, 9], ['chest', 4, 64, 9], ['glowstone', 0, 63, 13]]


def nobet():
    """Nöbet yeri: z 12'de altın plaka, arkasında sur ve iki fener. Kovalamaca için önü boş."""
    b = _dolu('gravel', 0, 63, 2, 0, 63, 11) + _dolu('stonebrick', -6, 64, 15, 6, 66, 15) + [['gold_block', 0, 63, 12]]
    for x in (-6, -4, -2, 0, 2, 4, 6):
        b.append(['stonebrick', x, 67, 15])
    for x in (-3, 3):
        b += [['fence', x, 64, 13], ['fence', x, 65, 13], ['torch', x, 66, 13]]
    return b + [['hay_block', 5, 64, 14], ['hay_block', 6, 64, 14], ['hay_block', 6, 65, 14], ['chest', -5, 64, 14], ['tallgrass', 3, 64, 6], ['tallgrass', -4, 64, 8], ['yellow_flower', -2, 64, 5]]


def parkur():
    """Koşu parkuru: dört plaka (3 x 3) çakıl yolla bağlı: başlangıç 0/3, 1. nokta -6/8, 2. nokta 5/12, bitiş 0/17."""
    n = [(0, 3), (-6, 8), (5, 12), (0, 17)]
    b = []
    for (x1, z1), (x2, z2) in zip(n, n[1:]):
        for i in range(41):
            x, z = round(x1 + (x2 - x1) * i / 40), round(z1 + (z2 - z1) * i / 40)
            b += [k for k in (['gravel', x, 63, z], ['gravel', x + 1, 63, z]) if k not in b]
    for (x, z), renk in zip(n, (0, 3, 1, 4)):
        b = [k for k in b if not (abs(k[1] - x) < 2 and abs(k[3] - z) < 2)] + _dolu('wool', x - 1, 63, z - 1, x + 1, 63, z + 1, renk)
        b += [['fence', x + 2, 64, z + 1], ['fence', x + 2, 65, z + 1], ['wool', x + 2, 66, z + 1, renk]]
    return b + [['hay_block', -9, 64, 9], ['hay_block', -9, 64, 10], ['hay_block', 8, 64, 13], ['yellow_flower', -2, 64, 9], ['red_flower', 2, 64, 7], ['tallgrass', 3, 64, 9], ['tallgrass', -4, 64, 13]]


def atis():
    """Atış yeri: z 1..20 arası yol, her beş blokta beyaz çizgi (z 5, 10, 15, 20), z 21'de 5 x 5 yün hedef tahtası."""
    b = [['quartz_block' if z % 5 == 0 else 'gravel', x, 63, z] for z in range(1, 21) for x in range(-2, 3)]
    b += [['wool', x, y, 21, 14 if max(abs(x), abs(y - 66)) != 1 else 0] for x in range(-2, 3) for y in range(64, 69)]
    for x in (-4, 4):
        b += [['fence', x, 64, 20], ['fence', x, 65, 20], ['torch', x, 66, 20]]
    return b + [['hay_block', -6, 64, 18], ['hay_block', -6, 64, 19], ['hay_block', -6, 65, 19], ['hay_block', 6, 64, 20], ['yellow_flower', -6, 64, 9], ['red_flower', 6, 64, 11], ['tallgrass', -6, 64, 13], ['tallgrass', 7, 64, 15]]



def arena():
    """Boss arenası: ortası x 0, z 15 olan yuvarlak taş zemin (yarıçap 9), çevresinde duvar ve sekiz fenerli kule. Kapısı z 5'te, demir parmaklık."""
    b, oy = _dolu('gravel', -1, 63, 1, 1, 63, 4), 15
    for x in range(-11, 12):
        for z in range(oy - 11, oy + 12):
            u = (x * x + (z - oy) ** 2) ** 0.5
            if u < 9.6:
                b.append(['nether_brick' if u < 1.5 or 5.6 <= u < 6.5 else 'cobblestone' if (x * 7 + z * 5) % 11 == 0 else 'stonebrick', x, 63, z])
            elif u < 11.1 and z > 4:      # köşelerden çapraz sızılmasın diye bir buçuk blok kalın
                b += [['iron_bars', x, y, z] for y in (64, 65, 66)] if abs(x) < 2 and z < oy else [['stonebrick', x, 64, z], ['stonebrick', x, 65, z]]
    for x, z in ((-3, 5), (3, 5), (-9, 10), (9, 10), (-10, 18), (10, 18), (-5, 24), (5, 24)):
        b = [k for k in b if not (k[1] == x and k[3] == z and k[2] > 63)] + _dolu('stonebrick', x, 64, z, x, 67, z) + [['glowstone', x, 68, z]]
    return b + [['nether_brick', x, 67, 5] for x in (-2, -1, 0, 1, 2)] + [['hay_block', 6, 64, 2], ['hay_block', 7, 64, 2], ['hay_block', 6, 65, 2], ['fence', -4, 64, 2], ['fence', -4, 65, 2], ['torch', -4, 66, 2], ['tallgrass', -6, 64, 1], ['yellow_flower', 5, 64, 0]]


DUNYA = {'atis': atis, 'demirci': demirci, 'meydan': meydan, 'kale': kale, 'nobet': nobet, 'parkur': parkur, 'arena': arena}
