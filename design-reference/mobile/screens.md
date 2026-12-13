# Каталог экранов Mobile (авто-выгрузка из Figma .fig)

Координаты дочерних элементов — абсолютные внутри экрана (px), вычислены из вложенных трансформаций Figma. Источник: extracted-design.json (node ids указаны). Размеры текстовых узлов — как в Figma.

### Mobile/01 Home/Empty Forest  (node 28:231, 390x844)
- FRAME "Mobile/01 Home/Empty Forest" @390x844 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 390x132 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=20/24/20/24 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=mobile> "Logo" @24,20 82x31 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @24,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @44,33.1 42x4.8 fill=IMAGE(86600132)
      - TEXT "[" @106,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=mobile> "HelpButton" @294,20 72x30 [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @294,19.5 72x31 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "AddTreeButton" @52,754 288x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @52,756 288x26 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER

### Mobile/17 No internet  (node 58:1492, 390x844)
- FRAME "Mobile/17 No internet" @390x844 fill=background/canvas=#ffffff
  - FRAME "container" @24,314 342x217 [auto-layout column gap=32 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @24,314 342x155 fill=text/primary=#000000 text="Похоже, соединение прервалось. \nПроверь подключение \nк интернету и попробуй ещё раз." font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=mobile> "Button" @69,501 252x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @69,503 252x26 fill=text/primary=#000000 text="[ повторить попытку ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - FRAME "Header" @0,0 390x132 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=20/24/20/24 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=mobile> "Logo" @24,20 82x31 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @24,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @44,33.1 42x4.8 fill=IMAGE(86600132)
      - TEXT "[" @106,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=mobile> "HelpButton" @294,20 72x30 [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @294,19.5 72x31 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/02 Home/Single Tree  (node 28:241, 390x844)
- FRAME "Mobile/02 Home/Single Tree" @390x844 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 390x132 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=20/24/20/24 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=mobile> "Logo" @24,20 82x31 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @24,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @44,33.1 42x4.8 fill=IMAGE(86600132)
      - TEXT "[" @106,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=mobile> "HelpButton" @294,20 72x30 [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @294,19.5 72x31 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Filled, device=mobile> "size=Large, Property=Filled02" @117,317 157x210
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @117,317 157x208 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - INSTANCE <State=Default, Version=Dark, size=mobile> "AddTreeButton" @52,754 288x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @52,756 288x26 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER

### Mobile/03 Home/Forest With Wish  (node 28:253, 390x844)
- FRAME "Mobile/03 Home/Forest With Wish" @390x844 fill=background/canvas=#ffffff
  - FRAME "Header" @0,0 390x132 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=20/24/20/24 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=mobile> "Logo" @24,20 82x31 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @24,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @44,33.1 42x4.8 fill=IMAGE(86600132)
      - TEXT "[" @106,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=mobile> "HelpButton" @294,20 72x30 [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @294,19.5 72x31 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "AddTreeButton" @52,754 288x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @52,756 288x26 fill=text/primary=#000000 text="[ добавить свою ёлочку ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Filled, device=mobile> "Tree01" @0,340 157x210
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @0,340 157x208 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - INSTANCE <size=Large, Property=Filled, device=mobile> "Tree02" @167,140 157x210
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @167,140 157x208 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - INSTANCE <size=small, Property=Filled, device=mobile> "Tree03" @295,365 66x101
    - TEXT "✦  /#\ /o.#\  | |" @295,362 61x104 fill=text/primary=#000000 text="  ✦  /#\\ /o.#\\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - INSTANCE <size=Medium, Property=Filled, device=mobile> "Tree04" @100,585 85x130
    - TEXT "✦  /#\  /o.#\ /#*o##\  | |" @100,585 85x130 fill=text/primary=#000000 text="   ✦   /#\\  /o.#\\ /#*o##\\   | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - INSTANCE <size=Large, Property=Filled, device=mobile> "Tree05" @172,455 157x210
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @172,455 157x208 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - INSTANCE <size=small, Property=Filled, device=mobile> "Tree06" @152,340 66x101
    - TEXT "✦  /#\ /o.#\  | |" @152,337 61x104 fill=text/primary=#000000 text="  ✦  /#\\ /o.#\\  | |" font=IBM Plex Mono Regular 28px lh=100% ls=0%
  - FRAME "WishMessage" @129,239 232x34 fill=background/canvas=#ffffff [auto-layout row gap=0 pad(t/r/b/l)=4/8/4/8 primary=MIN counter=CENTER]
    - TEXT "WishText" @137,243 216x26 fill=accent/red=#d21801 text="[ с новой годой! ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER

### Mobile/04 Size Selection/No Selection  (node 28:277, 390x844)
- FRAME "Mobile/04 Size Selection/No Selection" @390x844 fill=background/canvas=#ffffff
  - TEXT "Text" @24,104 342x31 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "ContentGroup02" @23.5,317 344x210 [auto-layout row gap=18 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=mobile> "size=small, Property=empty01" @23.5,426 66x101
      - TEXT ".  / \ / \  | |" @23.5,423 61x104 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=Roboto Mono Regular 28px lh=100% ls=0px
    - INSTANCE <size=Medium, Property=empty, device=mobile> "size=Medium, Property=empty02" @107.5,397 85x130
      - TEXT ".  / \  / \ / \  | |" @107.5,397 85x130 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=Roboto Mono Regular 28px lh=100% ls=0px
    - INSTANCE <size=Large, Property=empty, device=mobile> "size=Large, Property=empty03" @210.5,317 157x210
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @210.5,317 157x208 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - INSTANCE <State=Default, Version=Dark, size=mobile> "State=Default, Version=Dark, size=mobile03" @129.5,724 132x30 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @129.5,726 132x26 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/05 Size Selection/Large Tree Selected  (node 28:290, 390x844)
- FRAME "Mobile/05 Size Selection/Large Tree Selected" @390x844 fill=background/canvas=#ffffff
  - TEXT "Text" @24,104 342x31 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "State=Default, Version=Dark, size=mobile03" @129.5,724 132x30 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @129.5,726 132x26 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "ContentGroup02" @23.5,317 344x210 [auto-layout row gap=18 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=mobile> "size=small, Property=empty01" @23.5,426 66x101
      - TEXT ".  / \ / \  | |" @23.5,423 61x104 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=Roboto Mono Regular 28px lh=100% ls=0px
    - INSTANCE <size=Medium, Property=empty, device=mobile> "size=Medium, Property=empty02" @107.5,397 85x130
      - TEXT ".  / \  / \ / \  | |" @107.5,397 85x130 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=Roboto Mono Regular 28px lh=100% ls=0px
    - INSTANCE <size=Large, Property=empty, device=mobile> "size=Large, Property=empty03" @210.5,317 157x210
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @210.5,317 157x208 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px

### Mobile/06 Size Selection/Tooltip  (node 28:304, 390x844)
- FRAME "Mobile/06 Size Selection/Tooltip" @390x844 fill=background/canvas=#ffffff
  - TEXT "Text" @24,104 342x31 fill=text/primary=#000000 text="Выбери размер ёлки" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "ContentGroup02" @25,230 339x463 HIDDEN [auto-layout row gap=18 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=MAX]
    - INSTANCE <size=small, Property=empty, device=mobile> "size=small, Property=empty01" @65,567 66x101
      - TEXT ".  / \ / \  | |" @65,564 61x104 fill=text/primary=#000000 text="  .  / \\ /   \\  | |" font=Roboto Mono Regular 28px lh=100% ls=0px
    - INSTANCE <size=Medium, Property=empty, device=mobile> "size=Medium, Property=empty02" @175,532 85x130
      - TEXT ".  / \  / \ / \  | |" @175,532 85x130 fill=text/primary=#000000 text="   .   / \\  /   \\ /     \\   | |" font=Roboto Mono Regular 28px lh=100% ls=0px
    - INSTANCE <size=Large, Property=empty, device=mobile> "size=Large, Property=empty03" @85,230 157x210
      - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @85,230 157x208 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - INSTANCE <State=Default, Version=Dark, size=mobile> "State=Default, Version=Dark, size=mobile03" @129.5,724 132x30 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @129.5,726 132x26 fill=text/primary=#000000 text="[ выбрать ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Mobile> "Device=Mobile05" @24,337 342x184 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=40/20/20/20 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @44,377 302x124 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @44,377 302x78 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
      - FRAME "button container" @44,471 302x30 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=mobile> "button" @129,471 132x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=10/0/10/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @129,473 132x26 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @314,345 44x44
      - VECTOR "Vector" @328,359 16x16 stroke=#ffffff w=2.6666667461395264

### Mobile/07 Tree Decoration/No Decorations  (node 28:325, 390x844)
- FRAME "Mobile/07 Tree Decoration/No Decorations" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=MIN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @24,20 144x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @24,32 144x26 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop02" @168,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @168,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=empty, device=mobile> "Tree" @117,317 157x210
    - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @117,317 157x208 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - FRAME "FRAME02" @36,706 318x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @36,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Property 1=[#], State=Default, Colour=Default01" @36,718 48x24
        - TEXT "[#]" @36,718 36x26 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "O" @90,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[o], State=Default, Colour=Default> "O" @90,718 48x24
        - TEXT "[o]" @90,718 36x26 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @144,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Property 1=[.], State=Default, Colour=Default01" @144,718 48x24
        - TEXT "[.]" @144,718 36x26 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @198,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @198,718 48x24
        - TEXT "[*]" @198,718 36x26 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @252,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @252,718 48x24
        - TEXT "[•]" @252,718 36x26 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @306,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @306,718 48x24
        - TEXT "[ ]" @306,718 36x26 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "State=Default, Version=Dark, size=mobile03" @228.5,780 132x30 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @228.5,782 132x26 fill=text/primary=#000000 text="[ удалить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER

### Mobile/08 Tree Decoration/Decorated Tree  (node 28:349, 390x844)
- FRAME "Mobile/08 Tree Decoration/Decorated Tree" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @24,20 144x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @24,32 144x26 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop02" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Decorated, device=mobile> "Tree" @117,317 157x210
    - TEXT ".  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @117,317 157x208 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - FRAME "FRAME02" @36,706 318x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @36,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Property 1=[#], State=Default, Colour=Default01" @36,718 48x24
        - TEXT "[#]" @36,718 36x26 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "O" @90,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[o], State=Default, Colour=Default> "O" @90,718 48x24
        - TEXT "[o]" @90,718 36x26 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @144,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Property 1=[.], State=Default, Colour=Default01" @144,718 48x24
        - TEXT "[.]" @144,718 36x26 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @198,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @198,718 48x24
        - TEXT "[*]" @198,718 36x26 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @252,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @252,718 48x24
        - TEXT "[•]" @252,718 36x26 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @306,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @306,718 48x24
        - TEXT "[ ]" @306,718 36x26 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <State=Default, Version=Dark, size=mobile> "State=Default, Version=Dark, size=mobile03" @240,786 120x30 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @240,788 120x26 fill=text/primary=#000000 text="[ дальше ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER

### Mobile/09 Tree Decoration/Tooltip  (node 28:374, 390x844)
- FRAME "Mobile/09 Tree Decoration/Tooltip" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @24,20 144x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @24,32 144x26 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop02" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Теперь пора украсить ёлочку" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=empty, device=mobile> "Tree" @117,317 157x210
    - TEXT ".  / \  / \  / \  / \  / \ / \  | |" @117,317 157x208 fill=text/primary=#000000 text="      .      / \\     /   \\    /     \\   /       \\  /         \\ /           \\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - FRAME "FRAME02" @36,706 318x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @36,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[#], State=Default, Colour=Default> "Property 1=[#], State=Default, Colour=Default01" @36,718 48x24
        - TEXT "[#]" @36,718 36x26 fill=text/primary=#000000 text="[#]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "O" @90,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[o], State=Default, Colour=Default> "O" @90,718 48x24
        - TEXT "[o]" @90,718 36x26 fill=text/primary=#000000 text="[o]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @144,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[.], State=Default, Colour=Default> "Property 1=[.], State=Default, Colour=Default01" @144,718 48x24
        - TEXT "[.]" @144,718 36x26 fill=text/primary=#000000 text="[.]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @198,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @198,718 48x24
        - TEXT "[*]" @198,718 36x26 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @252,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @252,718 48x24
        - TEXT "[•]" @252,718 36x26 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @306,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @306,718 48x24
        - TEXT "[ ]" @306,718 36x26 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Mobile> "Device=Mobile06" @24,324 342x210 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=40/20/20/20 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @44,364 302x150 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @44,364 302x104 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
      - FRAME "button container" @44,484 302x30 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=mobile> "button" @115.5,484 159x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=10/0/10/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @115.5,483.5 159x31 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @314,332 44x44
      - VECTOR "Vector" @328,346 16x16 stroke=#ffffff w=2.6666667461395264

### Mobile/10 Add Star/No Star  (node 28:406, 390x844)
- FRAME "Mobile/10 Add Star/No Star" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @24,20 144x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @24,32 144x26 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop02" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x31 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Decorated, device=mobile> "Tree" @117,317 157x210
    - TEXT ".  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @117,317 157x208 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - FRAME "FRAME02" @63,706 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Property 1=[✦], State=Default, Colour=Default01" @63,718 48x24
        - TEXT "[✦]" @63,718 42x26 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @117,718 48x24
        - TEXT "[•]" @117,718 36x26 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @171,718 48x24
        - TEXT "[*]" @171,718 36x26 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Property 1=[§], State=Default, Colour=Default01" @225,718 48x24
        - TEXT "[§]" @225,718 36x26 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @279,718 48x24
        - TEXT "[ ]" @279,718 36x26 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/11 Add Star/Star Added  (node 28:429, 390x844)
- FRAME "Mobile/11 Add Star/Star Added" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @24,20 144x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @24,32 144x26 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop02" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x31 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Filled, device=mobile> "Tree" @117,317 157x210
    - TEXT "✦  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @117,317 157x208 fill=text/primary=#000000 text="      ✦      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - FRAME "FRAME02" @63,706 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Property 1=[✦], State=Default, Colour=Default01" @63,718 48x24
        - TEXT "[✦]" @63,718 42x26 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @117,718 48x24
        - TEXT "[•]" @117,718 36x26 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @171,718 48x24
        - TEXT "[*]" @171,718 36x26 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Property 1=[§], State=Default, Colour=Default01" @225,718 48x24
        - TEXT "[§]" @225,718 36x26 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @279,718 48x24
        - TEXT "[ ]" @279,718 36x26 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/12 Add Star/Tooltip  (node 28:451, 390x844)
- FRAME "Mobile/12 Add Star/Tooltip" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=SPACE_BETWEEN counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @24,20 144x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @24,32 144x26 fill=text/primary=#000000 text="[ очистить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop02" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x31 fill=text/primary=#000000 text="Добавим звёздочку?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <size=Large, Property=Decorated, device=mobile> "Tree" @117,317 157x210
    - TEXT ".  /#\  /o.#\  /#*o##\  /##.####\  /o###* ###\ /###########\  | |" @117,317 157x208 fill=text/primary=#000000 text="      .      /#\\     /o.#\\    /#*o##\\   /##.####\\  /o###* ###\\ /###########\\      | |" font=Roboto Mono Regular 28px lh=100% ls=0px
  - FRAME "FRAME02" @63,706 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=Default> "Property 1=[✦], State=Default, Colour=Default01" @63,718 48x24
        - TEXT "[✦]" @63,718 42x26 fill=text/primary=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[•], State=Default, Colour=Default> "Property 1=[•], State=Default, Colour=Default01" @117,718 48x24
        - TEXT "[•]" @117,718 36x26 fill=text/primary=#000000 text="[•]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[*], State=Default, Colour=Default> "Property 1=[*], State=Default, Colour=Default01" @171,718 48x24
        - TEXT "[*]" @171,718 36x26 fill=text/primary=#000000 text="[*]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[§], State=Default, Colour=Default> "Property 1=[§], State=Default, Colour=Default01" @225,718 48x24
        - TEXT "[§]" @225,718 36x26 fill=text/primary=#000000 text="[§]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,706 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[ ], State=Default, Colour=Default> "Property 1=[ ], State=Default, Colour=Default01" @279,718 48x24
        - TEXT "[ ]" @279,718 36x26 fill=text/primary=#000000 text="[ ]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Mobile> "Device=Mobile06" @24,337 342x184 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=40/20/20/20 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @44,377 302x124 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @44,377 302x78 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
      - FRAME "button container" @44,471 302x30 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=mobile> "button" @115.5,471 159x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=10/0/10/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @115.5,470.5 159x31 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @314,345 44x44
      - VECTOR "Vector" @328,359 16x16 stroke=#ffffff w=2.6666667461395264

### Mobile/13 Wish Form/Empty Field  (node 28:482, 390x844)
- FRAME "Mobile/13 Wish Form/Empty Field" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @33,388 324x69 [auto-layout column gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=mobile> "Property 1=Default, size=mobile01" @33,388 324x26 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "___________________________" @33,388 324x26 fill=text/primary=#000000 text="___________________________" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - TEXT "Text" @33,426 324x31 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME03" @63,712 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=red> "Property 1=[✦], State=Default, Colour=red01" @63,724 48x24
        - TEXT "[✦]" @63,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Property 1=[✦], State=Default, Colour=yellow01" @117,724 48x24
        - TEXT "[✦]" @117,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Property 1=[✦], State=Default, Colour=blue01" @171,724 48x24
        - TEXT "[✦]" @171,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Property 1=[✦], State=Default, Colour=blue light01" @225,724 48x24
        - TEXT "[✦]" @225,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Property 1=[✦], State=Default, Colour=gray01" @279,724 48x24
        - TEXT "[✦]" @279,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/14 Wish Form/Color Selected  (node 28:504, 390x844)
- FRAME "Mobile/14 Wish Form/Color Selected" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @33,388 324x69 [auto-layout column gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=mobile> "Property 1=Default, size=mobile01" @33,388 324x26 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "___________________________" @33,388 324x26 fill=accent/red=#d21801 text="___________________________" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - TEXT "Text" @33,426 324x31 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME03" @63,712 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Property 1=[✦], State=Click, Colour=red01" @63,724 48x24
        - TEXT "<✦>" @63,724 42x26 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Property 1=[✦], State=Default, Colour=yellow01" @117,724 48x24
        - TEXT "[✦]" @117,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Property 1=[✦], State=Default, Colour=blue01" @171,724 48x24
        - TEXT "[✦]" @171,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Property 1=[✦], State=Default, Colour=blue light01" @225,724 48x24
        - TEXT "[✦]" @225,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Property 1=[✦], State=Default, Colour=gray01" @279,724 48x24
        - TEXT "[✦]" @279,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/15 Wish Form/Text Entry  (node 28:526, 390x844)
- FRAME "Mobile/15 Wish Form/Text Entry" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @33,388 324x69 [auto-layout column gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Typing, size=mobile> "Property 1=Typing, size=mobile01" @33,388 324x26 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "ПРИВЕТ_____________________" @33,388 324x26 fill=accent/red=#d21801 text="ПРИВЕТ_____________________" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - TEXT "Text" @33,426 324x31 fill=text/primary=#000000 text="6/27" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME03" @63,712 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Property 1=[✦], State=Click, Colour=red01" @63,724 48x24
        - TEXT "<✦>" @63,724 42x26 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Property 1=[✦], State=Default, Colour=yellow01" @117,724 48x24
        - TEXT "[✦]" @117,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Property 1=[✦], State=Default, Colour=blue01" @171,724 48x24
        - TEXT "[✦]" @171,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Property 1=[✦], State=Default, Colour=blue light01" @225,724 48x24
        - TEXT "[✦]" @225,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Property 1=[✦], State=Default, Colour=gray01" @279,724 48x24
        - TEXT "[✦]" @279,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/16 Wish Form/Text Completed  (node 28:548, 390x844)
- FRAME "Mobile/16 Wish Form/Text Completed" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @33,388 324x69 [auto-layout column gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Filled, size=mobile> "Property 1=Filled, size=mobile01" @33,388 324x26 [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "ПРИВЕТ СДЕЛАЛА КРАСИВУЮ ЕЛЬ" @33,388 324x26 fill=accent/red=#d21801 text="ПРИВЕТ СДЕЛАЛА КРАСИВУЮ ЕЛЬ" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
    - TEXT "Text" @33,426 324x31 fill=text/primary=#000000 text="27/27" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME03" @63,712 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Click, Colour=red> "Property 1=[✦], State=Click, Colour=red01" @63,724 48x24
        - TEXT "<✦>" @63,724 42x26 fill=#000000 text="<✦>" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Property 1=[✦], State=Default, Colour=yellow01" @117,724 48x24
        - TEXT "[✦]" @117,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Property 1=[✦], State=Default, Colour=blue01" @171,724 48x24
        - TEXT "[✦]" @171,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Property 1=[✦], State=Default, Colour=blue light01" @225,724 48x24
        - TEXT "[✦]" @225,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Property 1=[✦], State=Default, Colour=gray01" @279,724 48x24
        - TEXT "[✦]" @279,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/17 Wish Form/Tooltip  (node 28:570, 390x844)
- FRAME "Mobile/17 Wish Form/Tooltip" @390x844 fill=background/canvas=#ffffff
  - FRAME "ContentGroup01" @0,20 390x50 [auto-layout row gap=0 pad(t/r/b/l)=0/24/0/24 primary=MAX counter=CENTER]
    - INSTANCE <State=Default, Version=Dark, size=desktop> "State=Default, Version=Dark, size=desktop01" @246,20 120x50 fill=background/canvas=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @246,32 120x26 fill=text/primary=#000000 text="[ готово ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - TEXT "Text" @24,104 342x62 fill=text/primary=#000000 text="Хочешь оставить\nнебольшое пожелание?" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME02" @24,300 342x80 HIDDEN [auto-layout column gap=12 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - INSTANCE <Property 1=Default, size=desktop> "Property 1=Default, size=desktop01" @24,300 342x48
      - TEXT "___________________________" @24,300 342x52 fill=text/primary=#000000 text="___________________________" font=IBM Plex Mono Regular 32px lh=100% ls=0% align=CENTER
    - TEXT "Text" @24,360 342x31 fill=text/primary=#000000 text="0/27" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - FRAME "FRAME03" @63,712 264x48 [auto-layout row gap=6 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - FRAME "ContentGroup01" @63,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=red> "Property 1=[✦], State=Default, Colour=red01" @63,724 48x24
        - TEXT "[✦]" @63,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME02" @117,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=yellow> "Property 1=[✦], State=Default, Colour=yellow01" @117,724 48x24
        - TEXT "[✦]" @117,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME03" @171,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue> "Property 1=[✦], State=Default, Colour=blue01" @171,724 48x24
        - TEXT "[✦]" @171,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME04" @225,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=blue light> "Property 1=[✦], State=Default, Colour=blue light01" @225,724 48x24
        - TEXT "[✦]" @225,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
    - FRAME "FRAME05" @279,712 48x48 [auto-layout row gap=0 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - INSTANCE <Property 1=[✦], State=Default, Colour=gray> "Property 1=[✦], State=Default, Colour=gray01" @279,724 48x24
        - TEXT "[✦]" @279,724 42x26 fill=#000000 text="[✦]" font=IBM Plex Mono Regular 20px lh=100% ls=0%
  - INSTANCE <State=Default, Version=Dark, size=mobile> "HelpButton" @24,786 72x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
    - TEXT "[ text ]" @24,785.5 72x31 fill=text/primary=#000000 text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
  - INSTANCE <Device=Mobile> "Device=Mobile06" @24,338 342x158 fill=icon/primary=#000000 [auto-layout column gap=0 pad(t/r/b/l)=40/20/20/20 primary=CENTER counter=CENTER]
    - FRAME "Текст и подтверждение" @44,378 302x98 [auto-layout column gap=16 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "Текст подсказки" @44,378 302x52 fill=text/inverse=#ffffff text="Text" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
      - FRAME "button container" @44,446 302x30 [auto-layout column gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
        - INSTANCE <State=Default, Version=Dark, size=mobile> "button" @115.5,446 159x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=10/0/10/0 primary=CENTER counter=CENTER]
          - TEXT "[ text ]" @115.5,445.5 159x31 fill=text/primary=#000000 text="[ Понятно ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
    - FRAME "Закрыть подсказку" @314,346 44x44
      - VECTOR "Vector" @328,360 16x16 stroke=#ffffff w=2.6666667461395264

### Mobile/18 Save/Success  (node 62:558, 390x844)
- FRAME "Mobile/18 Save/Success" @390x844 fill=background/canvas=#ffffff
  - FRAME "container" @24,314 342x155 [auto-layout column gap=32 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @24,314 342x93 fill=text/primary=#000000 text="Ёлка сохранена!\nВсе изменения сохранены." font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=mobile> "Button" @135,439 120x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @135,441 120x26 fill=text/primary=#000000 text="[ к ёлке ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - FRAME "Header" @0,0 390x132 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=20/24/20/24 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=mobile> "Logo" @24,20 82x31 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @24,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @44,33.1 42x4.8 fill=IMAGE(86600132)
      - TEXT "[" @106,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=mobile> "HelpButton" @294,20 72x30 [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @294,19.5 72x31 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER

### Mobile/19 Save/Error  (node 62:566, 390x844)
- FRAME "Mobile/19 Save/Error" @390x844 fill=background/canvas=#ffffff
  - FRAME "container" @24,314 342x155 [auto-layout column gap=32 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
    - TEXT "Text" @24,314 342x93 fill=text/primary=#000000 text="Не удалось \nсохранить ёлку.\nПопробуй ещё раз." font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
    - INSTANCE <State=Default, Version=Dark, size=mobile> "Button" @117,439 156x30 fill=action/primary/background=#ffffff [auto-layout row gap=10 pad(t/r/b/l)=0/0/0/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @117,441 156x26 fill=text/primary=#000000 text="[ повторить ]" font=IBM Plex Mono Regular 20px lh=100% ls=0% align=CENTER
  - FRAME "Header" @0,0 390x132 fill=background/inverse=#000000 [auto-layout row gap=0 pad(t/r/b/l)=20/24/20/24 primary=SPACE_BETWEEN counter=MIN]
    - INSTANCE <size=mobile> "Logo" @24,20 82x31 [auto-layout row gap=2 pad(t/r/b/l)=0/0/0/0 primary=MIN counter=CENTER]
      - TEXT "[" @24,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
      - ROUNDED_RECTANGLE "image 710" @44,33.1 42x4.8 fill=IMAGE(86600132)
      - TEXT "[" @106,20 18x31 fill=text/inverse=#ffffff text="[" font=IBM Plex Mono Regular 24px lh=100% ls=0%
    - INSTANCE <State=Default, Version=Light, size=mobile> "HelpButton" @294,20 72x30 [auto-layout row gap=10 pad(t/r/b/l)=12/0/12/0 primary=CENTER counter=CENTER]
      - TEXT "[ text ]" @294,19.5 72x31 fill=text/inverse=#ffffff text="[ ? ]" font=IBM Plex Mono Regular 24px lh=100% ls=0% align=CENTER
