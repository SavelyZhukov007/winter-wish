# Каталог экранов Tablet (авто-выгрузка из Figma .fig)

Координаты дочерних элементов — абсолютные внутри экрана (px), вычислены из вложенных трансформаций Figma. Источник: extracted-design.json (node ids указаны). Размеры текстовых узлов — как в Figma.

### Tablet/01 Home/Empty Forest  (node 28:600, 768x1024)
- FRAME "Tablet/01 Home/Empty Forest" @768x1024 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 768x180 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=28/36/28/36 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=desktop> "Logo" @36,28 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @36,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @58,45.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @134,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=tablet> "HelpButton" @636,28 96x60 [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @636,37 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "AddTreeButton" @154,572 461x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @154,581 461x42 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/17 No internet  (node 58:1477, 768x1024)
- FRAME "Tablet/17 No internet" @768x1024 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 768x180 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=28/36/28/36 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=desktop> "Logo" @36,28 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @36,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @58,45.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @134,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=tablet> "HelpButton" @636,28 96x60 [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @636,37 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "container" @63,418 643x188 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @63,418 643x126 fill=text/primary=#000000 text="Похоже, соединение прервалось. Проверь подключение \nк интернету и попробуй ещё раз." font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @183,564 403x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @183,564 403x42 fill=text/primary=#000000 text="[ повторить попытку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/02 Home/Single Tree  (node 28:610, 768x1024)
- FRAME "Tablet/02 Home/Single Tree" @768x1024 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 768x180 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=28/36/28/36 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=desktop> "Logo" @36,28 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @36,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @58,45.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @134,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=tablet> "HelpButton" @636,28 96x60 [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @636,37 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "size=Large, Property=Filled02" @275,404 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @275,390 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @154,946 461x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @154,946 461x42 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/03 Home/Forest With Wish  (node 28:622, 768x1024)
- FRAME "Tablet/03 Home/Forest With Wish" @768x1024 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 768x180 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=28/36/28/36 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=desktop> "Logo" @36,28 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @36,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @58,45.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @134,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=tablet> "HelpButton" @636,28 96x60 [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @636,37 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "WishMessage" @16,363 362x50 fill=background/canvas=#ffffff [auto-layout row gap=0 pad(t/r/b/l)=4/8/4/8 primary=MIN counter=CENTER]
    - TEXT "WishText" @24,367 346x42 fill=accent/red=#d21801 text="[ с новой годой! ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @154,946 461x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @154,946 461x42 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree01" @10,350 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @10,336 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree02" @535,145 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @535,131 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=small, Property=Filled, device=desktop_tablet> "Tree03" @665,500 85x126
    - TEXT "✦  /#\ /o.#\  | |" @665,478 84x144 fill=text/primary=#000000 text="  ✦  /#\\ /o.#\\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <size=Medium, Property=Filled, device=desktop_tablet> "Tree04" @410,760 118x161
    - TEXT "✦  /#\  /o.#\ /#*o##\  | |" @410,736 118x185 fill=text/primary=#000000 text="   ✦   /#\\  /o.#\\ /#*o##\\   | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree05" @215,500 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @215,486 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - INSTANCE <size=small, Property=Filled, device=desktop_tablet> "Tree06" @20,650 85x126
    - TEXT "✦  /#\ /o.#\  | |" @20,628 84x144 fill=text/primary=#000000 text="  ✦  /#\\ /o.#\\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%

### Tablet/04 Size Selection/No Selection  (node 28:646, 768x1024)
- FRAME "Tablet/04 Size Selection/No Selection" @768x1024 fill=background/canvas=#ffffff
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "ContentGroup02" @110,384 549x282 [auto-layout row gap=64 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=desktop_tablet> "size=small, Property=empty01" @110,540 85x126
      - TEXT ".  / \ / \  | |" @110,518 85x148 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Medium, Property=empty, device=desktop_tablet> "size=Medium, Property=empty02" @259,505 118x161
      - TEXT ".  / \  / \ / \  | |" @259,481 118x185 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "size=Large, Property=empty03" @441,384 218x282
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @441,370 219x296 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @279,946 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @279,946 212x42 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/05 Size Selection/Large Tree Selected  (node 28:659, 768x1024)
- FRAME "Tablet/05 Size Selection/Large Tree Selected" @768x1024 fill=background/canvas=#ffffff
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "ContentGroup02" @110,384 549x282 [auto-layout row gap=64 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=desktop_tablet> "size=small, Property=empty01" @110,540 85x126
      - TEXT ".  / \ / \  | |" @110,518 85x148 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Medium, Property=empty, device=desktop_tablet> "size=Medium, Property=empty02" @259,505 118x161
      - TEXT ".  / \  / \ / \  | |" @259,481 118x185 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Large, Property=Selected, device=desktop_tablet> "size=Large, Property=Selected03" @441,384 218x282
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @441,378 219x296 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
      - ROUNDED_RECTANGLE "Индикатор выбора" @500,673 100x2 fill=icon/primary=#000000
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @279,946 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @279,946 212x42 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/06 Size Selection/Tooltip  (node 28:673, 768x1024)
- FRAME "Tablet/06 Size Selection/Tooltip" @768x1024 fill=background/canvas=#ffffff
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "ContentGroup02" @115,384 537x282 HIDDEN [auto-layout row gap=64 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=desktop_tablet> "size=small, Property=empty01" @115,531 85x126
      - TEXT ".  / \ / \  | |" @115,509 85x148 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Medium, Property=empty, device=desktop_tablet> "size=Medium, Property=empty02" @259,498 118x161
      - TEXT ".  / \  / \ / \  | |" @259,474 118x185 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
    - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "size=Large, Property=empty03" @434,384 218x282
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @434,370 219x296 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Tablet> "Device=Tablet04" @104,393 560x276 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=50/48/32/48 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @152,443 464x194 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @152,443 464x126 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @152,593 464x44 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=tablet> "button" @278,593 212x44 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=7/0/7/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @278,594 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @612,401 44x44
      - VECTOR "Vector" @626,415 16x16 stroke=#ffffff w=2.6666667461395264
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @279,946 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @279,946 212x42 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/07 Tree Decoration/No Decorations  (node 28:694, 768x1024)
- FRAME "Tablet/07 Tree Decoration/No Decorations" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @36,28 231x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @36,37 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet02" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "Tree" @275,379 218x282
    - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @275,365 219x296 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - FRAME "FRAME02" @202,848 364x48 [auto-layout row gap=8 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @202,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Property 1=[#], State=Default, Colour=Default01" @205,857 48x30
        - TEXT "[#]" @205,857 58x42 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "O" @264,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[o], State=Default, Colour=Default> "O" @267,857 48x30
        - TEXT "[o]" @267,857 58x42 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME02" @326,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Property 1=[.], State=Default, Colour=Default01" @329,857 48x30
        - TEXT "[.]" @329,857 58x42 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME03" @388,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @391,857 48x30
        - TEXT "[*]" @391,857 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME04" @450,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @453,857 48x30
        - TEXT "[•]" @453,857 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME05" @512,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @515,857 48x30
        - TEXT "[ ]" @515,857 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @520,937 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @520,937 212x42 fill=text/primary=#000000 text="[ удалить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/08 Tree Decoration/Decorated Tree  (node 28:718, 768x1024)
- FRAME "Tablet/08 Tree Decoration/Decorated Tree" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @36,28 231x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @36,37 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet02" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Decorated, device=desktop_tablet> "Tree" @275,379 218x282
    - TEXT ".  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @275,365 219x296 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - FRAME "FRAME02" @202,848 364x48 [auto-layout row gap=8 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @202,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Property 1=[#], State=Default, Colour=Default01" @205,857 48x30
        - TEXT "[#]" @205,857 58x42 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "O" @264,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[o], State=Default, Colour=Default> "O" @267,857 48x30
        - TEXT "[o]" @267,857 58x42 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME02" @326,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Property 1=[.], State=Default, Colour=Default01" @329,857 48x30
        - TEXT "[.]" @329,857 58x42 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME03" @388,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @391,857 48x30
        - TEXT "[*]" @391,857 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME04" @450,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @453,857 48x30
        - TEXT "[•]" @453,857 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME05" @512,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @515,857 48x30
        - TEXT "[ ]" @515,857 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @520,937 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @520,937 212x42 fill=text/primary=#000000 text="[ удалить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/09 Tree Decoration/Tooltip  (node 28:743, 768x1024)
- FRAME "Tablet/09 Tree Decoration/Tooltip" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @36,28 231x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @36,37 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet02" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=empty, device=desktop_tablet> "Tree" @275,379 218x282
    - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @275,365 219x296 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <Device=Tablet> "Device=Tablet06" @104,372 560x318 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=50/48/32/48 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @152,422 464x236 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @152,422 464x168 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @152,614 464x44 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=tablet> "button" @278,614 212x44 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=7/0/7/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @278,615 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @612,380 44x44
      - VECTOR "Vector" @626,394 16x16 stroke=#ffffff w=2.6666667461395264
  - FRAME "FRAME02" @202,848 364x48 [auto-layout row gap=8 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @202,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Property 1=[#], State=Default, Colour=Default01" @205,857 48x30
        - TEXT "[#]" @205,857 58x42 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "O" @264,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[o], State=Default, Colour=Default> "O" @267,857 48x30
        - TEXT "[o]" @267,857 58x42 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME02" @326,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Property 1=[.], State=Default, Colour=Default01" @329,857 48x30
        - TEXT "[.]" @329,857 58x42 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME03" @388,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @391,857 48x30
        - TEXT "[*]" @391,857 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME04" @450,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @453,857 48x30
        - TEXT "[•]" @453,857 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME05" @512,848 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @515,857 48x30
        - TEXT "[ ]" @515,857 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @520,937 212x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @520,937 212x42 fill=text/primary=#000000 text="[ удалить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/10 Add Star/No Star  (node 28:775, 768x1024)
- FRAME "Tablet/10 Add Star/No Star" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @36,28 231x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @36,37 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet02" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Decorated, device=desktop_tablet> "Tree" @275,379 218x282
    - TEXT ".  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @275,365 219x296 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - FRAME "FRAME02" @233,940 302x48 [auto-layout row gap=8 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @233,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Property 1=[✦], State=Default, Colour=Default01" @236,949 48x30
        - TEXT "[✦]" @236,949 67x42 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME02" @295,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @298,949 48x30
        - TEXT "[•]" @298,949 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME03" @357,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @360,949 48x30
        - TEXT "[*]" @360,949 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME04" @419,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Property 1=[§], State=Default, Colour=Default01" @422,949 48x30
        - TEXT "[§]" @422,949 58x42 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME05" @481,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @484,949 48x30
        - TEXT "[ ]" @484,949 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/11 Add Star/Star Added  (node 28:798, 768x1024)
- FRAME "Tablet/11 Add Star/Star Added" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @36,28 231x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @36,37 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet02" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Filled, device=desktop_tablet> "Tree" @275,379 218x282
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @275,365 219x296 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - FRAME "FRAME02" @233,940 302x48 [auto-layout row gap=8 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @233,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Property 1=[✦], State=Default, Colour=Default01" @236,949 48x30
        - TEXT "[✦]" @236,949 67x42 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME02" @295,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @298,949 48x30
        - TEXT "[•]" @298,949 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME03" @357,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @360,949 48x30
        - TEXT "[*]" @360,949 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME04" @419,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Property 1=[§], State=Default, Colour=Default01" @422,949 48x30
        - TEXT "[§]" @422,949 58x42 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME05" @481,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @484,949 48x30
        - TEXT "[ ]" @484,949 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/12 Add Star/Tooltip  (node 28:820, 768x1024)
- FRAME "Tablet/12 Add Star/Tooltip" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @36,28 231x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @36,37 231x42 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet02" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x42 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Decorated, device=desktop_tablet> "Tree" @275,379 218x282
    - TEXT ".  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @275,365 219x296 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 32px lh=100% ls=0%
  - FRAME "FRAME02" @233,940 302x48 [auto-layout row gap=8 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @233,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Property 1=[✦], State=Default, Colour=Default01" @236,949 48x30
        - TEXT "[✦]" @236,949 67x42 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME02" @295,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @298,949 48x30
        - TEXT "[•]" @298,949 58x42 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME03" @357,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @360,949 48x30
        - TEXT "[*]" @360,949 58x42 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME04" @419,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Property 1=[§], State=Default, Colour=Default01" @422,949 48x30
        - TEXT "[§]" @422,949 58x42 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - FRAME "FRAME05" @481,940 54x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @484,949 48x30
        - TEXT "[ ]" @484,949 58x42 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Tablet> "Device=Tablet06" @104,393 560x276 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=50/48/32/48 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @152,443 464x194 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @152,443 464x126 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @152,593 464x44 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=tablet> "button" @278,593 212x44 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=7/0/7/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @278,594 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @612,401 44x44
      - VECTOR "Vector" @626,415 16x16 stroke=#ffffff w=2.6666667461395264

### Tablet/13 Wish Form/Empty Field  (node 28:851, 768x1024)
- FRAME "Tablet/13 Wish Form/Empty Field" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet01" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @127,360 514x106 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "Property 1=Default, size=desktop01" @127,360 514x48
      - TEXT "___________________________" @125,360 519x42 fill=text/primary=#000000 text="___________________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @127,424 514x42 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @213,946 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Default, Colour=red> "Button" @213,946 67x42
      - TEXT "[✦]" @213,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @282,946 67x42
      - TEXT "[✦]" @282,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @351,946 67x42
      - TEXT "[✦]" @351,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @420,946 67x42
      - TEXT "[✦]" @420,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @489,946 67x42
      - TEXT "[✦]" @489,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%

### Tablet/14 Wish Form/Color Selected  (node 28:873, 768x1024)
- FRAME "Tablet/14 Wish Form/Color Selected" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet01" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @127,360 514x106 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "Property 1=Default, size=desktop01" @127,360 514x48
      - TEXT "___________________________" @125,360 519x42 fill=accent/red=#d21801 text="___________________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @127,424 514x42 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @213,946 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Button" @213,946 67x42
      - TEXT "<✦>" @213,946 67x42 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @282,946 67x42
      - TEXT "[✦]" @282,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @351,946 67x42
      - TEXT "[✦]" @351,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @420,946 67x42
      - TEXT "[✦]" @420,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @489,946 67x42
      - TEXT "[✦]" @489,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%

### Tablet/15 Wish Form/Text Entry  (node 28:895, 768x1024)
- FRAME "Tablet/15 Wish Form/Text Entry" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet01" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @127,360 514x106 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Typing, size=desktop> "Property 1=Typing, size=desktop01" @127,360 514x48
      - TEXT "ПРИВЕТ_____________________" @125,360 519x42 fill=accent/red=#d21801 text="ПРИВЕТ_____________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @127,424 514x42 fill=text/primary=#000000 text="6/27" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @213,946 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Button" @213,946 67x42
      - TEXT "<✦>" @213,946 67x42 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @282,946 67x42
      - TEXT "[✦]" @282,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @351,946 67x42
      - TEXT "[✦]" @351,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @420,946 67x42
      - TEXT "[✦]" @420,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @489,946 67x42
      - TEXT "[✦]" @489,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%

### Tablet/16 Wish Form/Text Completed  (node 28:917, 768x1024)
- FRAME "Tablet/16 Wish Form/Text Completed" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet01" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @127,360 514x106 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Filled, size=desktop> "Property 1=Filled, size=desktop01" @127,360 514x48
      - TEXT "ПРИВЕТ СДЕЛАЛА КРАСИВУЮ ЕЛЬ" @125,360 519x42 fill=accent/red=#d21801 text="ПРИВЕТ СДЕЛАЛА КРАСИВУЮ ЕЛЬ" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @127,424 514x42 fill=text/primary=#000000 text="27/27" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "Container" @213,946 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Button" @213,946 67x42
      - TEXT "<✦>" @213,946 67x42 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @282,946 67x42
      - TEXT "[✦]" @282,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @351,946 67x42
      - TEXT "[✦]" @351,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @420,946 67x42
      - TEXT "[✦]" @420,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @489,946 67x42
      - TEXT "[✦]" @489,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%

### Tablet/17 Wish Form/Tooltip  (node 28:939, 768x1024)
- FRAME "Tablet/17 Wish Form/Tooltip" @768x1024 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,28 768x60 [auto-layout row gap=0 pad(t/r/b/l)=0/36/0/36 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=tablet> "State=Default, Version=Dark, size=tablet01" @540,28 192x60 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @540,37 192x42 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - TEXT "Text" @60,140 648x84 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @127,360 514x88 HIDDEN [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "Property 1=Default, size=desktop01" @127,360 514x48
      - TEXT "___________________________" @127,360 514x64 fill=text/primary=#000000 text="___________________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @127,424 514x42 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=desktop> "HelpButton" @36,928 96x60 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @36,937 96x42 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Tablet> "Device=Tablet05" @104,414 560x234 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=50/48/32/48 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @152,464 464x152 [auto-layout column gap=24 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @152,464 464x84 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
      - FRAME "button container" @152,572 464x44 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=tablet> "button" @278,572 212x44 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=7/0/7/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @278,573 212x42 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @612,422 44x44
      - VECTOR "Vector" @626,436 16x16 stroke=#ffffff w=2.6666667461395264
  - FRAME "Container" @213,946 343x42 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=[✦], State=Default, Colour=red> "Button" @213,946 67x42
      - TEXT "[✦]" @213,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Button" @282,946 67x42
      - TEXT "[✦]" @282,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Button" @351,946 67x42
      - TEXT "[✦]" @351,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Button" @420,946 67x42
      - TEXT "[✦]" @420,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Button" @489,946 67x42
      - TEXT "[✦]" @489,946 67x42 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 32px lh=100% ls=0%

### Tablet/18 Save/Success  (node 62:542, 768x1024)
- FRAME "Tablet/18 Save/Success" @768x1024 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 768x180 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=28/36/28/36 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=desktop> "Logo" @36,28 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @36,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @58,45.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @134,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=tablet> "HelpButton" @636,28 96x60 [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @636,37 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "container" @63,439 643x146 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @63,439 643x84 fill=text/primary=#000000 text="Ёлка сохранена!\nВсе изменения сохранены." font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @288.5,543 192x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @288.5,543 192x42 fill=text/primary=#000000 text="[ к ёлке ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER

### Tablet/19 Save/Error  (node 62:550, 768x1024)
- FRAME "Tablet/19 Save/Error" @768x1024 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 768x180 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=28/36/28/36 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=desktop> "Logo" @36,28 98x42 [auto-layout row gap=4 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @36,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @58,45.92 54x6.17 fill=IMAGE(86600132)
      - TEXT "[" @134,28 18x42 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 32px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=tablet> "HelpButton" @636,28 96x60 [auto-layout row gap=10 pad(t/r/b/l)=9/0/9/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @636,37 96x42 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
  - FRAME "container" @63,439 643x146 [auto-layout column gap=20 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @63,439 643x84 fill=text/primary=#000000 text="Не удалось сохранить ёлку.\nПопробуй ещё раз." font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=tablet> "Button" @259.5,543 250x42 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @259.5,543 250x42 fill=text/primary=#000000 text="[ повторить ]" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
