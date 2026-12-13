# Каталог экранов Desktop (авто-выгрузка из Figma .fig)

Координаты дочерних элементов — абсолютные внутри экрана (px), вычислены из вложенных трансформаций Figma. Источник: extracted-design.json (node ids указаны). Размеры текстовых узлов — как в Figma.

### Desktop/03 Home/Forest With Wish  (node 4:37, 1440x900)
- FRAME "Desktop/03 Home/Forest With Wish" @1440x900 fill=background/canvas=#ffffff
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @286,277 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @286,263 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @1101,136 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @1101,122 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <Christmas tree/small/Filled> "Tree" @980,403 97x168
    - TEXT "✦  /#\ /o.#\  | |" @980,403 85x148 fill=text/primary=#000000 text="  ✦  /#\\ /o.#\\  | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Medium, Property=Filled, device=desktop_tablet> "Tree" @811,542 118x161
    - TEXT "✦  /#\  /o.#\ /#*o##\  | |" @811,518 118x185 fill=text/primary=#000000 text="   ✦   /#\\  /o.#\\ /#*o##\\   | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @404,351 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @404,337 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <Christmas tree/small/Filled> "Tree" @33,459 97x168
    - TEXT "✦  /#\ /o.#\  | |" @33,459 85x148 fill=text/primary=#000000 text="  ✦  /#\\ /o.#\\  | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - FRAME "WishBanner" @218,434 356x53
    - ROUNDED_RECTANGLE "BannerBackground" @218,434 356x49 fill=background/canvas=#ffffff
    - TEXT "BannerGreeting" @222,441 346x46 fill=accent/red=#d21801 text="[ с новой годой! ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @490,810 461x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @490,810 461x42 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Header" @0,0 1440x220 fill=background/inverse=#000000
    - INSTANCE <State=Default, Version=Light, size=desktop> "Button" @1295,36 96x42 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @1295,36 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <size=desktop> "Logo" @48,36 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @48,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @70,53.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @146,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - stars (decor) frame @10,-14 1421x243 glyph counts {".":10,"·":13,"⋆":8} (positions: extracted-design.json node 70:783)

### Desktop/02 Home/Single Tree  (node 16:244, 1440x900)
- FRAME "Desktop/02 Home/Single Tree" @1440x900 fill=background/canvas=#ffffff
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @490,810 461x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @490,810 461x42 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Header" @0,0 1440x220 fill=background/inverse=#000000
    - INSTANCE <State=Default, Version=Light, size=desktop> "Button" @1295,36 96x42 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @1295,36 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <size=desktop> "Logo" @48,36 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @48,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @70,53.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @146,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @302,376 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @302,362 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - stars (decor) frame @10,-14 1421x243 glyph counts {".":10,"·":13,"⋆":8} (positions: extracted-design.json node 70:750)

### Desktop/01 Home/Empty Forest  (node 11:42, 1440x900)
- FRAME "Desktop/01 Home/Empty Forest" @1440x900 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 1440x220 fill=background/inverse=#000000
    - INSTANCE <State=Default, Version=Light, size=desktop> "Button" @1295,36 96x42 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @1295,36 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <size=desktop> "Logo" @48,36 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @48,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @70,53.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @146,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @490,810 461x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @490,810 461x42 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - stars (decor) frame @10,-14 1421x243 glyph counts {".":10,"·":13,"⋆":8} (positions: extracted-design.json node 70:749)

### Desktop/17 No internet  (node 58:1465, 1440x900)
- FRAME "Desktop/17 No internet" @1440x900 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 1440x220 fill=background/inverse=#000000
    - INSTANCE <State=Default, Version=Light, size=desktop> "Button" @1295,36 96x42 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @1295,36 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <size=desktop> "Logo" @48,36 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @48,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @70,53.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @146,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "container" @303,377 834x146 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @303,377 834x84 fill=text/primary=#000000 text="Похоже, соединение прервалось. Проверь подключение к интернету и попробуй ещё раз." font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @518.5,481 403x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @518.5,481 403x42 fill=text/primary=#000000 text="[ повторить попытку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - stars (decor) frame @10,-14 1421x243 glyph counts {".":10,"·":13,"⋆":8} (positions: extracted-design.json node 70:885)

### Desktop/04 Size Selection/No Selection  (node 4:54, 1440x900)
- FRAME "Desktop/04 Size Selection/No Selection" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @547,140 346x42 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @430,309 581x282 [auto-layout row gap=80 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=desktop_tablet> "Tree" @430,465 85x126
      - TEXT ".  / \ / \  | |" @430,443 84x144 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Medium, Property=empty, device=desktop_tablet> "Tree" @595,430 118x161
      - TEXT ".  / \  / \ / \  | |" @595,406 118x180 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "Tree" @793,309 218x282
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @793,295 219x288 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @615,810 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @615,810 212x42 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Desktop/06 Size Selection/Tooltip  (node 16:307, 1440x900)
- FRAME "Desktop/06 Size Selection/Tooltip" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @547,140 346x42 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @430,300 581x282 [auto-layout row gap=80 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=desktop_tablet> "Tree" @430,456 85x126
      - TEXT ".  / \ / \  | |" @430,434 84x144 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Medium, Property=empty, device=desktop_tablet> "Tree" @595,421 118x161
      - TEXT ".  / \  / \ / \  | |" @595,397 118x180 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "Tree" @793,300 218x282
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @793,286 219x288 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @615,810 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @615,810 212x42 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Desktop> "ModalResponsive" @370,311 700x278 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=64/80/64/80 primary=CENTER counter=CENTER]
    - FRAME "content" @450,375 540x150 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Text" @450,375 540x84 fill=text/inverse=#ffffff text="Выбери понравивуюся ёлку \nи нажми кнопку [ выбрать ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @450,483 540x42 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=desktop> "button" @614,483 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @614,483 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "lucide/x" @1018,331 32x32
      - VECTOR "Vector" @1026,339 16x16 stroke=#ffffff w=2.6666667461395264

### Desktop/05 Size Selection/Large Tree Selected  (node 16:271, 1440x900)
- FRAME "Desktop/05 Size Selection/Large Tree Selected" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @547,140 346x42 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @430,309 581x282 [auto-layout row gap=80 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=desktop_tablet> "Tree" @430,465 85x126
      - TEXT ".  / \ / \  | |" @430,443 84x144 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Medium, Property=empty, device=desktop_tablet> "Tree" @595,430 118x161
      - TEXT ".  / \  / \ / \  | |" @595,406 118x180 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Large, Property=Selected, device=desktop_tablet> "Tree" @793,309 218x282
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @793,303 219x288 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
      - ROUNDED_RECTANGLE "Индикатор выбора" @852,598 100x2 fill=icon/primary=#000000
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @615,810 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @615,810 212x42 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Desktop/07 Tree Decoration/No Decorations  (node 4:59, 1440x900)
- FRAME "Desktop/07 Tree Decoration/No Decorations" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @461,140 519x42 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,36 231x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,36 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Buttons" @516,810 408x42 [auto-layout row gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Button" @516,810 58x42
      - TEXT "[#]" @516,810 58x42 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[o], State=Default, Colour=Default> "Button" @586,810 58x42
      - TEXT "[o]" @586,810 58x42 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Button" @656,810 58x42
      - TEXT "[.]" @656,810 58x42 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Button" @726,810 58x42
      - TEXT "[*]" @726,810 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Button" @796,810 58x42
      - TEXT "[•]" @796,810 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Button" @866,810 58x42
      - TEXT "[ ]" @866,810 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "Tree" @611,309 218x282
    - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @611,295 219x288 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%

### Desktop/09 Tree Decoration/Tooltip  (node 16:336, 1440x900)
- FRAME "Desktop/09 Tree Decoration/Tooltip" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @461,140 519x42 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,36 231x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,36 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Buttons" @516,810 408x42 [auto-layout row gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Button" @516,810 58x42
      - TEXT "[#]" @516,810 58x42 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[o], State=Default, Colour=Default> "Button" @586,810 58x42
      - TEXT "[o]" @586,810 58x42 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Button" @656,810 58x42
      - TEXT "[.]" @656,810 58x42 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Button" @726,810 58x42
      - TEXT "[*]" @726,810 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Button" @796,810 58x42
      - TEXT "[•]" @796,810 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Button" @866,810 58x42
      - TEXT "[ ]" @866,810 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "Tree" @611,300 218x282
    - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @611,286 219x288 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <Device=Desktop> "ModalResponsive" @370,290 700x320 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=64/80/64/80 primary=CENTER counter=CENTER]
    - FRAME "content" @450,354 540x192 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Text" @450,354 540x126 fill=text/inverse=#ffffff text="Нажимай на символы и собирай свою ёлку. Когда закончишь нажми кнопку [ готово ] " font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @450,504 540x42 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=desktop> "button" @614,504 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @614,504 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "lucide/x" @1018,310 32x32
      - VECTOR "Vector" @1026,318 16x16 stroke=#ffffff w=2.6666667461395264

### Desktop/08 Tree Decoration/Decorated Tree  (node 16:194, 1440x900)
- FRAME "Desktop/08 Tree Decoration/Decorated Tree" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @461,140 519x42 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,36 231x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,36 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Buttons" @516,810 408x42 [auto-layout row gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Button" @516,810 58x42
      - TEXT "[#]" @516,810 58x42 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[o], State=Default, Colour=Default> "Button" @586,810 58x42
      - TEXT "[o]" @586,810 58x42 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Button" @656,810 58x42
      - TEXT "[.]" @656,810 58x42 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Button" @726,810 58x42
      - TEXT "[*]" @726,810 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Button" @796,810 58x42
      - TEXT "[•]" @796,810 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Button" @866,810 58x42
      - TEXT "[ ]" @866,810 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @611,309 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @611,295 219x296 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%

### Desktop/10 Add Star/No Star  (node 4:66, 1440x900)
- FRAME "Desktop/10 Add Star/No Star" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @547,140 346x42 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,36 231x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,36 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Buttons" @547,810 347x42 [auto-layout row gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Button" @547,810 67x42
      - TEXT "[✦]" @547,810 67x42 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Button" @626,810 58x42
      - TEXT "[•]" @626,810 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Button" @696,810 58x42
      - TEXT "[*]" @696,810 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Button" @766,810 58x42
      - TEXT "[§]" @766,810 58x42 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Button" @836,810 58x42
      - TEXT "[ ]" @836,810 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @611,309 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @611,295 219x296 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%

### Desktop/12 Add Star/Tooltip  (node 16:407, 1440x900)
- FRAME "Desktop/12 Add Star/Tooltip" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @547,140 346x42 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,36 231x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,36 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Buttons" @547,810 347x42 [auto-layout row gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Button" @547,810 67x42
      - TEXT "[✦]" @547,810 67x42 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Button" @626,810 58x42
      - TEXT "[•]" @626,810 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Button" @696,810 58x42
      - TEXT "[*]" @696,810 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Button" @766,810 58x42
      - TEXT "[§]" @766,810 58x42 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Button" @836,810 58x42
      - TEXT "[ ]" @836,810 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @611,300 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @611,286 219x296 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <Device=Desktop> "ModalResponsive" @370,311 700x278 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=64/80/64/80 primary=CENTER counter=CENTER]
    - FRAME "content" @450,375 540x150 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Text" @450,375 540x84 fill=text/inverse=#ffffff text="Выбери украшение на макушку ёлочки или оставь её пустой" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @450,483 540x42 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=desktop> "button" @614,483 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @614,483 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "lucide/x" @1018,331 32x32
      - VECTOR "Vector" @1026,339 16x16 stroke=#ffffff w=2.6666667461395264

### Desktop/11 Add Star/Star Added  (node 16:221, 1440x900)
- FRAME "Desktop/11 Add Star/Star Added" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @547,140 346x42 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,36 231x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,36 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Buttons" @547,810 347x42 [auto-layout row gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Button" @547,810 67x42
      - TEXT "[✦]" @547,810 67x42 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Button" @626,810 58x42
      - TEXT "[•]" @626,810 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Button" @696,810 58x42
      - TEXT "[*]" @696,810 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Button" @766,810 58x42
      - TEXT "[§]" @766,810 58x42 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Button" @836,810 58x42
      - TEXT "[ ]" @836,810 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @611,309 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @611,295 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%

### Desktop/13 Wish Form/Empty Field  (node 4:73, 1440x900)
- FRAME "Desktop/13 Wish Form/Empty Field" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @528,140 384x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @549,810 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Default, Colour=red> "Button" @549,810 67x42
      - TEXT "[✦]" @549,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @618,810 67x42
      - TEXT "[✦]" @618,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @687,810 67x42
      - TEXT "[✦]" @687,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @756,810 67x42
      - TEXT "[✦]" @756,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @825,810 67x42
      - TEXT "[✦]" @825,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "Layout" @456,401 528x98 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "InputField" @456,401 528x42
      - TEXT "___________________________" @456,401 528x42 fill=text/primary=#000000 text="___________________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @456,463 528x36 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 28px lh=100% ls=0% align=CENTER

### Desktop/17 Wish Form/Tooltip  (node 16:437, 1440x900)
- FRAME "Desktop/17 Wish Form/Tooltip" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @528,140 384x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @549,810 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Default, Colour=red> "Button" @549,810 67x42
      - TEXT "[✦]" @549,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @618,810 67x42
      - TEXT "[✦]" @618,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @687,810 67x42
      - TEXT "[✦]" @687,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @756,810 67x42
      - TEXT "[✦]" @756,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @825,810 67x42
      - TEXT "[✦]" @825,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "Layout" @456,304.5 528x98 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "InputField" @456,304.5 528x42
      - TEXT "___________________________" @456,304.5 528x42 fill=text/primary=#000000 text="___________________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @456,366.5 528x36 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 28px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Desktop> "ModalResponsive" @370,311 700x278 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=64/80/64/80 primary=CENTER counter=CENTER]
    - FRAME "content" @450,375 540x150 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Text" @450,375 540x84 fill=text/inverse=#ffffff text="Напиши текст или оставь поле пустым" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @450,483 540x42 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=desktop> "button" @614,483 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @614,483 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "lucide/x" @1018,331 32x32
      - VECTOR "Vector" @1026,339 16x16 stroke=#ffffff w=2.6666667461395264

### Desktop/14 Wish Form/Color Selected  (node 16:124, 1440x900)
- FRAME "Desktop/14 Wish Form/Color Selected" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @528,140 384x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @549,810 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Button" @549,810 67x42
      - TEXT "<✦>" @549,810 67x42 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @618,810 67x42
      - TEXT "[✦]" @618,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @687,810 67x42
      - TEXT "[✦]" @687,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @756,810 67x42
      - TEXT "[✦]" @756,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @825,810 67x42
      - TEXT "[✦]" @825,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "Layout" @456,401 528x98 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "InputField" @456,401 528x42
      - TEXT "___________________________" @456,401 528x42 fill=accent/red=#d21801 text="___________________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @456,463 528x36 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 28px lh=100% ls=0% align=CENTER

### Desktop/15 Wish Form/Text Entry  (node 16:148, 1440x900)
- FRAME "Desktop/15 Wish Form/Text Entry" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @528,140 384x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @549,810 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Button" @549,810 67x42
      - TEXT "<✦>" @549,810 67x42 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @618,810 67x42
      - TEXT "[✦]" @618,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @687,810 67x42
      - TEXT "[✦]" @687,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @756,810 67x42
      - TEXT "[✦]" @756,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @825,810 67x42
      - TEXT "[✦]" @825,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "Layout" @456,401 528x98 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "InputField" @456,401 528x42
      - TEXT "___________________________" @456,401 528x42 fill=accent/red=#d21801 text="ПРИВЕТ_____________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @456,463 528x36 fill=text/primary=#000000 text="6/27" font=IBM Plex Mono Regular 28px lh=100% ls=0% align=CENTER

### Desktop/16 Wish Form/Text Completed  (node 16:171, 1440x900)
- FRAME "Desktop/16 Wish Form/Text Completed" @1440x900 fill=background/canvas=#ffffff
  - TEXT "Text" @528,140 384x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @48,810 96x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @48,810 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @1200,36 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @1200,36 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @549,810 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Button" @549,810 67x42
      - TEXT "<✦>" @549,810 67x42 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @618,810 67x42
      - TEXT "[✦]" @618,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @687,810 67x42
      - TEXT "[✦]" @687,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @756,810 67x42
      - TEXT "[✦]" @756,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @825,810 67x42
      - TEXT "[✦]" @825,810 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "Layout" @456,401 528x98 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "InputField" @456,401 528x42
      - TEXT "___________________________" @456,401 528x42 fill=accent/red=#d21801 text="ПРИВЕТ СДЕЛАЛА КРАСИВУЮ ЕЛЬ" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @456,463 528x36 fill=text/primary=#000000 text="27/27" font=IBM Plex Mono Regular 28px lh=100% ls=0% align=CENTER

### Desktop/18 Save/Success  (node 62:526, 1440x900)
- FRAME "Desktop/18 Save/Success" @1440x900 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 1440x220 fill=background/inverse=#000000
    - INSTANCE <State=Default, Version=Light, size=desktop> "Button" @1295,36 96x42 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @1295,36 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <size=desktop> "Logo" @48,36 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @48,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @70,53.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @146,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "container" @303,377 834x146 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @303,377 834x84 fill=text/primary=#000000 text="Ёлка сохранена!\nВсе изменения сохранены." font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @624,481 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @624,481 192x42 fill=text/primary=#000000 text="[ к ёлке ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - stars (decor) frame @10,-14 1421x243 glyph counts {".":10,"·":13,"⋆":8} (positions: extracted-design.json node 70:918)

### Desktop/19 Save/Error  (node 62:534, 1440x900)
- FRAME "Desktop/19 Save/Error" @1440x900 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 1440x220 fill=background/inverse=#000000
    - INSTANCE <State=Default, Version=Light, size=desktop> "Button" @1295,36 96x42 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @1295,36 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <size=desktop> "Logo" @48,36 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @48,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @70,53.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @146,36 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - FRAME "container" @303,377 834x146 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @303,377 834x84 fill=text/primary=#000000 text="Не удалось сохранить ёлку.\nПопробуй ещё раз." font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "Button" @595,481 250x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @595,481 250x42 fill=text/primary=#000000 text="[ повторить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - stars (decor) frame @10,-14 1421x243 glyph counts {".":10,"·":13,"⋆":8} (positions: extracted-design.json node 70:852)
