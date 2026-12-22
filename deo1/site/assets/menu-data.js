/* ============================================================
   Podaci za Jelovnik i Kartu pića — Kapija Svrljiga
   Cene su u RSD. Svaka stavka ima ime na srpskom (name) i
   engleski prevod (name_en) gde je dostupan. Kategorije i
   naslovi grupa prevedeni su na sr/en/bg/ro.
   ============================================================ */

const JELOVNIK = {
  "predjela": {
    label: "Predjela", label_en:"Starters", label_bg:"Предястия", label_ro:"Aperitive",
    groups: [
      {
        title: "Hladna predjela", title_en:"Cold Starters", title_bg:"Студени предястия", title_ro:"Aperitive reci",
        items: [
          { name: "Ordever mix za četiri osobe", name_en:"Mix appetizer for four", name_bg:"Микс предястие за четирима", name_ro:"Platou aperitiv pentru patru", sub: "urnebes, kriška sira, čajna, pečenica, suvi vrat, kulen, goveđa pršuta", sub_en:"urnebes spread, cheese, smoked sausage, dry cured pork loin, dry cured pork neck, kulen sausage, beef prosciutto", sub_bg:"урнебес, резен сирене, суха наденица, сушен свински врат, кулен, говежда пастърма", sub_ro:"urnebes, felie de brânză, cârnați afumați, ceafă de porc uscată, cârnați kulen, prosciutto de vită", price: 2000 },
          { name: "Bob", name_bg:"Боб", name_ro:"Fasole boabe", name_en:"Broad Beans", gr: "200gr", price: 400 },
          { name: "Pihtije", name_bg:"Пача", name_ro:"Piftie", name_en:"Aspic", gr: "200gr", price: 400 },
        ]
      },
      {
        title: "Sirevi", title_en:"Cheeses", title_bg:"Сирена", title_ro:"Brânzeturi",
        items: [
          { name: "Kravlji sir", name_bg:"Краве сирене", name_ro:"Brânză de vacă", name_en:"Cow Cheese", gr: "300gr", price: 700 },
          { name: "Ovčiji sir", name_bg:"Овче сирене", name_ro:"Brânză de oaie", name_en:"Sheep Cheese", gr: "300gr", price: 1000 },
          { name: "Kajmak", name_en:"Kaymak", name_bg:"Каймак", name_ro:"Cаimac", sub: "Srpski tradicionalni kajmak", sub_en:"Traditional Serbian cream", sub_bg:"Традиционен сръбски каймак", sub_ro:"Smântână tradițională sârbească", gr: "100gr", price: 300 },
          { name: "Paprika u pavlaci", name_bg:"Чушки в заквасена сметана", name_ro:"Ardei în smântână", name_en:"Peppers in Sour Cream", gr: "200gr", price: 400 },
          { name: "Urnebes", name_bg:"Урнебес", name_ro:"Urnebes", name_en:"Urnebes Spread", gr: "200gr", price: 400 },
        ]
      },
      {
        title: "Topla predjela", title_en:"Hot Starters", title_bg:"Топли предястия", title_ro:"Aperitive calde",
        items: [
          { name: "Omlet sa sirom ili šunkom", name_bg:"Омлет със сирене или шунка", name_ro:"Omletă cu brânză sau șuncă", name_en:"Omelette with Cheese or Ham", gr: "200gr", price: 350 },
          { name: "Omlet sa slaninom", name_bg:"Омлет с бекон", name_ro:"Omletă cu bacon", name_en:"Omelette with Bacon", gr: "200gr", price: 400 },
          { name: "Pohovani kačkavalj", name_bg:"Панирано кашкавал", name_ro:"Cașcaval pane", name_en:"Breaded Cheese", gr: "300gr", price: 600 },
          { name: "Beli muž", name_en:"Melted Cheese", name_bg:"Топено сирене", name_ro:"Brânză topită", sub: "Topljeni sir", sub_en:"Melted cheese", sub_bg:"Топено сирене", sub_ro:"Brânză topită", gr: "300gr", price: 700 },
          { name: "Tortilje sa nadevom", name_bg:"Пълнени тортили", name_ro:"Tortilla cu umplutură", name_en:"Filled Tortillas", gr: "300gr", price: 450 },
          { name: "Tortilja sa piletinom", name_bg:"Тортила с пиле", name_ro:"Tortilla cu pui", name_en:"Chicken Tortilla", gr: "300gr", price: 850 },
          { name: "Šampinjoni", name_bg:"Печурки на скара", name_ro:"Ciuperci la grătar", name_en:"Grilled Mushrooms", gr: "300gr", price: 450 },
          { name: "Domaća sukana pita", name_bg:"Домашна баница", name_ro:"Plăcintă tradițională", name_en:"Homemade Pie", gr: "300gr", price: 600 },
        ]
      },
    ]
  },
  "corbe-prilozi": {
    label: "Čorbe i prilozi", label_en:"Soups & Sides", label_bg:"Супи и гарнитури", label_ro:"Supe și garnituri",
    groups: [
      {
        title: "Čorbe", title_en:"Soups", title_bg:"Супи", title_ro:"Supe",
        items: [
          { name: "Teleća čorba", name_bg:"Телешка супа", name_ro:"Supă de vițel", name_en:"Veal Soup", gr: "0.33l", price: 400 },
          { name: "Jagnjeća čorba", name_bg:"Агнешка супа", name_ro:"Supă de miel", name_en:"Lamb Soup", gr: "0.33l", price: 400 },
        ]
      },
      {
        title: "Prilozi", title_en:"Side Dishes", title_bg:"Гарнитури", title_ro:"Garnituri",
        items: [
          { name: "Pomfrit", name_bg:"Пържени картофи", name_ro:"Cartofi prăjiți", name_en:"French Fries", gr: "200gr", price: 300 },
          { name: "Pomfrit sa sirom", name_bg:"Пържени картофи със сирене", name_ro:"Cartofi prăjiți cu brânză", name_en:"Fries with Cheese", gr: "200gr", price: 350 },
          { name: "Pekarski krompir", name_bg:"Печен картоф", name_ro:"Cartofi la cuptor", name_en:"Baked Potato", gr: "200gr", price: 300 },
          { name: "Grilovano povrće", name_bg:"Печени зеленчуци на скара", name_ro:"Legume la grătar", name_en:"Grilled Vegetables", gr: "200gr", price: 450 },
          { name: "Kečap", name_bg:"Кетчуп", name_ro:"Ketchup", name_en:"Ketchup", gr: "50gr", price: 50 },
          { name: "Majonez", name_bg:"Майонеза", name_ro:"Maioneză", name_en:"Mayonnaise", gr: "50gr", price: 80 },
          { name: "Senf", name_bg:"Горчица", name_ro:"Muștar", name_en:"Mustard", gr: "50gr", price: 80 },
        ]
      },
    ]
  },
  "rostilj": {
    label: "Roštilj", label_en:"Grill", label_bg:"Скара", label_ro:"Grătar",
    groups: [
      {
        title: "Pljeskavice i burgeri", title_en:"Burgers", title_bg:"Кюфтета и бургери", title_ro:"Chiftele și burgeri",
        items: [
          { name: "Pljeskavica", name_bg:"Пляскавица", name_ro:"Pljeskavica", name_en:"Burger", gr: "150gr", price: 300 },
          { name: "Pljeskavica", name_bg:"Пляскавица", name_ro:"Pljeskavica", name_en:"Burger", gr: "200gr", price: 400 },
          { name: "Pljeskavica", name_bg:"Пляскавица", name_ro:"Pljeskavica", name_en:"Burger", gr: "300gr", price: 700 },
          { name: "Juneća pljeskavica", name_bg:"Телешка пляскавица", name_ro:"Pljeskavica de vită", name_en:"Beef Burger", gr: "200gr", price: 700 },
          { name: "Juneća pljeskavica", name_bg:"Телешка пляскавица", name_ro:"Pljeskavica de vită", name_en:"Beef Burger", gr: "300gr", price: 1000 },
          { name: "Specijal hamburger", name_bg:"Специален хамбургер", name_ro:"Hamburger special", name_en:"Special Hamburger", gr: "200gr", price: 1100 },
          { name: "Gurmanska pljeskavica", name_bg:"Гурме пляскавица", name_ro:"Pljeskavica gourmet", name_en:"Gourmet Burger", gr: "400gr", price: 900 },
        ]
      },
      {
        title: "Ćevapi", title_en:"Ćevapi", title_bg:"Кебапчета", title_ro:"Cevapi",
        items: [
          { name: "Ćevapi", name_bg:"Кебапчета", name_ro:"Cevapi", name_en:"Ćevapi", gr: "10 komada / 400gr", price: 1000 },
          { name: "Juneći ćevapi", name_bg:"Телешки кебапчета", name_ro:"Cevapi de vită", name_en:"Beef Ćevapi", gr: "300gr", price: 1100 },
          { name: "Sarajevski ćevapi", name_bg:"Сараевски кебапчета", name_ro:"Cevapi sarajevez", name_en:"Sarajevo-style Ćevapi", gr: "300gr", price: 1200 },
          { name: "Banjalučki ćevapi", name_bg:"Бањалучки кебапчета", name_ro:"Cevapi Banja Luka", name_en:"Banja Luka-style Ćevapi", gr: "300gr", price: 1200 },
          { name: "Ćevapi na kajmaku", name_bg:"Кебапчета с каймак", name_ro:"Cevapi cu smântână", name_en:"Ćevapi with Kaymak", gr: "10 komada / 300gr", price: 1200 },
        ]
      },
      {
        title: "Svinjetina", title_en:"Pork", title_bg:"Свинско", title_ro:"Carne de porc",
        items: [
          { name: "Uštipci", name_bg:"Мекици", name_ro:"Gogoși sărate", name_en:"Fried Dough Bites", gr: "400gr", price: 1000 },
          { name: "Domaća kobasica", name_bg:"Домашна наденица", name_ro:"Cârnați de casă", name_en:"Homemade Sausage", gr: "300gr", price: 1200 },
          { name: "Svinjski ražnjić", name_bg:"Свински шишчета", name_ro:"Frigărui de porc", name_en:"Pork Skewer", gr: "300gr", price: 1000 },
          { name: "Dimljena vešalica", name_bg:"Пушено свинско филе", name_ro:"Mușchi afumat", name_en:"Smoked Pork Steak", gr: "400gr", price: 1200 },
          { name: "Punjena vešalica", name_bg:"Пълнено свинско филе", name_ro:"Mușchi umplut", name_en:"Stuffed Pork Steak", gr: "600gr", price: 1800 },
          { name: "Punjena vešalica", name_bg:"Пълнено свинско филе", name_ro:"Mușchi umplut", name_en:"Stuffed Pork Steak", gr: "800gr", price: 2000 },
          { name: "Punjena vešalica", name_bg:"Пълнено свинско филе", name_ro:"Mușchi umplut", name_en:"Stuffed Pork Steak", gr: "1kg", price: 2500 },
          { name: "Bela vešalica", name_bg:"Бяло свинско филе", name_ro:"Mușchi alb", name_en:"Pork Steak", gr: "500gr", price: 1500 },
          { name: "Seljačko meso", name_bg:"Селско месо", name_ro:"Carne țărănească", name_en:"Countryside Pork", gr: "500gr", price: 1200 },
        ]
      },
      {
        title: "Piletina", title_en:"Chicken", title_bg:"Пилешко", title_ro:"Pui",
        items: [
          { name: "Pileći file", name_bg:"Пилешко филе", name_ro:"Piept de pui", name_en:"Chicken Fillet", gr: "300gr", price: 1000 },
          { name: "Piletina sa 4 vrste sira", name_bg:"Пиле с 4 вида сирене", name_ro:"Pui cu 4 tipuri de brânză", name_en:"Chicken with Four Cheeses", gr: "300gr", price: 1200 },
          { name: "Piletina u susamu", name_bg:"Пиле в сусам", name_ro:"Pui cu susan", name_en:"Sesame Chicken", gr: "300gr", price: 1100 },
          { name: "Punjeni pileći file", name_bg:"Пълнено пилешко филе", name_ro:"Piept de pui umplut", name_en:"Stuffed Chicken Fillet", gr: "600gr", price: 1500 },
          { name: "Pileći ražnjić", name_bg:"Пилешки шишчета", name_ro:"Frigărui de pui", name_en:"Chicken Skewer", gr: "300gr", price: 1100 },
          { name: "Hrskava piletina", name_bg:"Хрупкаво пиле", name_ro:"Pui crocant", name_en:"Crispy Chicken", gr: "300gr", price: 1000 },
          { name: "Pileći batak", name_bg:"Пилешко бутче", name_ro:"Pulpă de pui", name_en:"Chicken Drumstick", gr: "300gr", price: 900 },
          { name: "Dimljeni batak", name_bg:"Пушено пилешко бутче", name_ro:"Pulpă de pui afumată", name_en:"Smoked Drumstick", gr: "300gr", price: 1000 },
          { name: "Punjeni batak", name_bg:"Пълнено пилешко бутче", name_ro:"Pulpă de pui umplută", name_en:"Stuffed Drumstick", gr: "500gr", price: 1500 },
        ]
      },
      {
        title: "Jela po porudžbini", title_en:"Made to Order", title_bg:"По поръчка", title_ro:"La comandă",
        items: [
          { name: "Bečka šnicla", name_bg:"Виенски шницел", name_ro:"Șnițel vienez", name_en:"Wiener Schnitzel", gr: "300gr", price: 1300 },
        ]
      },
      {
        title: "Mix roštilj — za 4 osobe", title_en:"Mixed Grill — for 4", title_bg:"Микс скара — за 4 души", title_ro:"Grătar mixt — pentru 4",
        items: [
          { name: "Mix roštilj 1", name_en:"Mixed Grill 1", name_bg:"Микс скара 1", name_ro:"Grătar mixt 1", sub: "Ćevapi, dimljena vešalica, kobasica, pileći file, pomfrit", sub_en:"Ćevapi, smoked pork steak, sausage, chicken fillet, french fries", sub_bg:"Кебапчета, пушено свинско, наденица, пилешко филе, пържени картофи", sub_ro:"Cevapi, ceafă afumată, cârnați, piept de pui, cartofi prăjiți", gr: "1.5kg", price: 3800 },
          { name: "Mix roštilj 2", name_en:"Mixed Grill 2", name_bg:"Микс скара 2", name_ro:"Grătar mixt 2", sub: "Uštipci, bela vešalica, seljačko meso, batak, pomfrit", sub_en:"Doughnuts, pork steak, pork neck, chicken drumstick, french fries", sub_bg:"Мekiци, свинско контрафиле, свински врат, пилешко бутче, пържени картофи", sub_ro:"Gogoși sărate, cotlet de porc, ceafă de porc, pulpă de pui, cartofi prăjiți", gr: "1.5kg", price: 3800 },
        ]
      },
    ]
  },
  "pecenja-ribe": {
    label: "Pečenja i ribe", label_en:"Roasts & Fish", label_bg:"Печено и риба", label_ro:"Fripturi și pește",
    groups: [
      {
        title: "Pečenja ispod sača", title_en:"Under-the-Bell Roasts", title_bg:"Печено под сач", title_ro:"Fripturi sub clopot",
        items: [
          { name: "Praseće pečenje", name_bg:"Печено прасе", name_ro:"Friptură de porc", name_en:"Roast Suckling Pig", gr: "1kg", price: 3000 },
          { name: "Jagnjeće pečenje", name_bg:"Печено агнешко", name_ro:"Friptură de miel", name_en:"Roast Lamb", gr: "1kg", price: 4000 },
          { name: "Jagnjetina ispod sača", name_bg:"Агнешко под сач", name_ro:"Miel sub clopot de tuci", name_en:"Lamb Under the Bell", gr: "1kg", price: 4000 },
          { name: "Teletina ispod sača", name_bg:"Телешко под сач", name_ro:"Vițel sub clopot de tuci", name_en:"Veal Under the Bell", gr: "1kg", price: 4000 },
        ]
      },
      {
        title: "Ribe", title_en:"Fish", title_bg:"Риба", title_ro:"Pește",
        items: [
          { name: "Pastrmka", name_bg:"Пъстърва", name_ro:"Păstrăv", name_en:"Trout", gr: "1kg", price: 2200 },
          { name: "Brancin", name_bg:"Лаврак", name_ro:"Lavrac", name_en:"Sea Bass", gr: "1kg", price: 2700 },
          { name: "Orada", name_bg:"Ципура", name_ro:"Doradă", name_en:"Sea Bream", gr: "1kg", price: 3000 },
        ]
      },
    ]
  },
  "gotova-jela": {
    label: "Gotova jela", label_en:"Ready Meals", label_bg:"Готови ястия", label_ro:"Mâncăruri gata",
    groups: [
      {
        title: "Gotova jela", title_en:"Ready Meals", title_bg:"Готови ястия", title_ro:"Mâncăruri gata",
        items: [
          { name: "Pasulj na tavče", name_bg:"Боб в тавче", name_ro:"Fasole la tavă", name_en:"Baked Beans", gr: "300gr", price: 600 },
          { name: "Jagnjeće sarmice sa pavlakom", name_bg:"Агнешки сарми със заквасена сметана", name_ro:"Sarmale de miel cu smântână", name_en:"Lamb Cabbage Rolls with Sour Cream", gr: "300gr", price: 800 },
          { name: "Gulaš", name_bg:"Гулаш", name_ro:"Gulaș", name_en:"Beef Goulash", gr: "300gr", price: 1000 },
          { name: "Janija", name_bg:"Агнешка яхния", name_ro:"Tocăniță de miel", name_en:"Lamb Goulash", gr: "300gr", price: 900 },
          { name: "Pasulj sa kobasicom ili slaninom", name_bg:"Боб с наденица или бекон", name_ro:"Fasole cu cârnați sau bacon", name_en:"Beans with Sausage or Bacon", gr: "300gr", price: 900 },
          { name: "Butkica u kajmaku i renu", name_bg:"Свинско коленце с каймак и хрян", name_ro:"Ciolan cu smântână și hrean", name_en:"Pork Knuckle with Kaymak & Horseradish", gr: "300gr", price: 1000 },
        ]
      },
    ]
  },
  "salate": {
    label: "Salate", label_en:"Salads", label_bg:"Салати", label_ro:"Salate",
    groups: [
      {
        title: "Obrok salate", title_en:"Meal Salads", title_bg:"Салати за хранене", title_ro:"Salate ca fel principal",
        items: [
          { name: "Cezar salata", name_en:"Caesar Salad", name_bg:"Цезар салата", name_ro:"Salată Caesar", sub: "Piletina, slanina, dresing", sub_en:"Chicken, bacon, dressing", sub_bg:"Пиле, бекон, дресинг", sub_ro:"Pui, bacon, dressing", gr: "400gr", price: 800 },
          { name: "Tuna salata", name_bg:"Салата с риба тон", name_ro:"Salată cu ton", name_en:"Tuna Salad", gr: "400gr", price: 800 },
        ]
      },
      {
        title: "Salate", title_en:"Salads", title_bg:"Салати", title_ro:"Salate",
        items: [
          { name: "Srpska salata", name_bg:"Сръбска салата", name_ro:"Salată sârbească", name_en:"Serbian Salad", gr: "400gr", price: 400 },
          { name: "Šopska salata", name_bg:"Шопска салата", name_ro:"Salată șopska", name_en:"Shopska Salad", gr: "400gr", price: 500 },
          { name: "Moravska salata", name_bg:"Моравска салата", name_ro:"Salată moravă", name_en:"Moravian Salad", gr: "400gr", price: 500 },
          { name: "Grčka salata", name_bg:"Гръцка салата", name_ro:"Salată grecească", name_en:"Greek Salad", gr: "400gr", price: 500 },
          { name: "Vitaminska salata", name_bg:"Витаминна салата", name_ro:"Salată de vitamine", name_en:"Vitamin Salad", gr: "400gr", price: 400 },
          { name: "Kupus salata", name_bg:"Салата от зеле", name_ro:"Salată de varză", name_en:"Cabbage Salad", gr: "200gr", price: 300 },
          { name: "Paradajz salata", name_bg:"Доматена салата", name_ro:"Salată de roșii", name_en:"Tomato Salad", gr: "200gr", price: 300 },
          { name: "Krastavac salata", name_bg:"Салата от краставици", name_ro:"Salată de castraveți", name_en:"Cucumber Salad", gr: "200gr", price: 300 },
        ]
      },
      {
        title: "Ukiseljeno i namazi", title_en:"Pickles & Spreads", title_bg:"Кисели и намази", title_ro:"Murături și paste",
        items: [
          { name: "Paprika slatka u ulju", name_bg:"Сладка чушка в олио", name_ro:"Ardei dulce în ulei", name_en:"Sweet Peppers in Oil", gr: "1kom", price: 100 },
          { name: "Paprika ljuta u ulju", name_bg:"Люта чушка в олио", name_ro:"Ardei iute în ulei", name_en:"Hot Peppers in Oil", gr: "1kom", price: 90 },
          { name: "Ljutenica", name_bg:"Лютеница", name_ro:"Lutenița", name_en:"Ljutenica Spread", gr: "100gr", price: 300 },
          { name: "Pinđur", name_bg:"Пинджур", name_ro:"Pindjur", name_en:"Pindjur Spread", gr: "100gr", price: 300 },
          { name: "Ajvar", name_bg:"Айвар", name_ro:"Ivar", name_en:"Homemade Ajvar", gr: "100gr", price: 300 },
          { name: "Papričice punjene sirom", name_bg:"Чушки, пълнени със сирене", name_ro:"Ardei umpluți cu brânză", name_en:"Peppers Stuffed with Cheese", gr: "1kom", price: 60 },
          { name: "Kiseli kupus", name_bg:"Кисело зеле", name_ro:"Varză murată", name_en:"Pickled Cabbage", gr: "200gr", price: 300 },
          { name: "Trljanica", name_bg:"Тръляница", name_ro:"Trlianița", name_en:"Leek & Dried Pepper Spread", gr: "200gr", price: 400 },
          { name: "Albanska salata", name_en:"Albanian Salad", name_bg:"Албанска салата", name_ro:"Salată albaneză", sub: "Hleb, aleva paprika", sub_en:"Bread, cayenne pepper", sub_bg:"Хляб, лют червен пипер", sub_ro:"Pâine, boia iute", gr: "150gr", price: 150 },
          { name: "Masline", name_bg:"Маслини", name_ro:"Măsline", name_en:"Olives", gr: "250gr", price: 300 },
          { name: "Turšija", name_bg:"Туршия", name_ro:"Murături", name_en:"Pickled Vegetables", gr: "400gr", price: 400 },
        ]
      },
    ]
  },
  "sendvici": {
    label: "Sendviči i pekarski", label_en:"Sandwiches & Bakery", label_bg:"Сандвичи и хлебни", label_ro:"Sandvișuri și panificație",
    groups: [
      {
        title: "Lepinje i sendviči", title_en:"Flatbread & Sandwiches", title_bg:"Питки и сандвичи", title_ro:"Turte și sandvișuri",
        items: [
          { name: "Domaća lepinja", name_bg:"Домашна питка", name_ro:"Pâine tradițională", name_en:"Homemade Flatbread", price: 80 },
          { name: "Domaća pogača", name_bg:"Домашна погача", name_ro:"Pogace tradițională", name_en:"Homemade Bread", price: 200 },
          { name: "Lepinja sa kajmakom", name_bg:"Питка с каймак", name_ro:"Pâine cu smântână", name_en:"Flatbread with Kaymak", price: 250 },
          { name: "Sendviči", name_en:"Sandwiches", name_bg:"Сандвичи", name_ro:"Sandvișuri", sub: "Šunka, pečenica, kulen ili suvi vrat", sub_en:"Ham, dry cured pork loin, kulen sausage or dry cured pork neck", sub_bg:"Шунка, суха наденица, кулен или сушен свински врат", sub_ro:"Șuncă, cârnați uscați, kulen sau ceafă de porc uscată", price: 350 },
        ]
      },
    ]
  },
  "deserti": {
    label: "Deserti", label_en:"Desserts", label_bg:"Десерти", label_ro:"Deserturi",
    groups: [
      {
        title: "Deserti", title_en:"Desserts", title_bg:"Десерти", title_ro:"Deserturi",
        items: [
          { name: "Baklava", name_bg:"Баклава", name_ro:"Baclava", name_en:"Baklava", gr: "1kom", price: 250 },
          { name: "Pita sa jabukom i kuglom sladoleda", name_bg:"Баница с ябълки и топка сладолед", name_ro:"Plăcintă cu mere și înghețată", name_en:"Apple Pie with Ice Cream", gr: "1kom", price: 400 },
          { name: "Palačinke", name_en:"Pancakes", name_bg:"Палачинки", name_ro:"Clătite", sub: "Eurokrem, keks, med, pekmez, džem", sub_en:"Chocolate-hazelnut spread, biscuit, honey, fruit jam", sub_bg:"Шоколадов крем, бисквити, мед, конфитюр", sub_ro:"Cremă de ciocolată, biscuiți, miere, gem", gr: "1kom", price: 200 },
          { name: "Kugla sladoleda", name_bg:"Топка сладолед", name_ro:"Cupă de înghețată", name_en:"Scoop of Ice Cream", gr: "1kugla", price: 120 },
        ]
      },
    ]
  },
};

const PICA = {
  "rakije": {
    label: "Rakije", label_en:"Brandies", label_bg:"Ракии", label_ro:"Rachiuri",
    groups: [
      {
        title: "Rakije", title_en:"Brandies", title_bg:"Ракии", title_ro:"Rachiuri",
        items: [
          { name: "Loza 13. jul", name_bg:"Лоза 13 юли", name_ro:"Rachiu de struguri 13 iulie", name_en:"Loza 13. jul (Grape Brandy)", gr: "0.05l", price: 220 },
          { name: "Loza Oplenac", name_bg:"Лоза Опленац", name_ro:"Rachiu de struguri Oplenac", name_en:"Loza Oplenac (Grape Brandy)", gr: "0.05l", price: 220 },
          { name: "Žuta loza", name_bg:"Жълта лоза", name_ro:"Rachiu galben de struguri", name_en:"Yellow Grape Brandy", gr: "0.05l", price: 220 },
          { name: "Stomaklija", name_bg:"Стомаклия", name_ro:"Stomaclia", name_en:"Herbal Liqueur", gr: "0.05l", price: 230 },
          { name: "Lincura", name_bg:"Линцура", name_ro:"Lincură", name_en:"Lincura (Herbal Brandy)", gr: "0.05l", price: 250 },
          { name: "Kantarionova rakija", name_bg:"Жълт кантарион ракия", name_ro:"Rachiu de sunătoare", name_en:"St. John's Wort Brandy", gr: "0.05l", price: 250 },
          { name: "Šljiva Nasledje Ed.3", name_bg:"Шлива Наследие Изд.3", name_ro:"Țuică de prune Nasledje Ed.3", name_en:"Plum Brandy, 3 years", gr: "0.05l", price: 300 },
          { name: "Dunja Nasledje Ed.3", name_bg:"Дюла Наследие Изд.3", name_ro:"Rachiu de gutui Nasledje Ed.3", name_en:"Quince Brandy", gr: "0.05l", price: 350 },
          { name: "Šljiva Nasledje Ed.8", name_bg:"Шлива Наследие Изд.8", name_ro:"Țuică de prune Nasledje Ed.8", name_en:"Plum Brandy, 8 years", gr: "0.05l", price: 400 },
          { name: "Viljamovka Nasledje Ed.3", name_bg:"Вилямовка Наследие Изд.3", name_ro:"Rachiu de pere Nasledje Ed.3", name_en:"Pear Brandy", gr: "0.05l", price: 350 },
          { name: "Kleka Nasledje Ed.3", name_bg:"Клека Наследие Изд.3", name_ro:"Rachiu de ienupăr Nasledje Ed.3", name_en:"Juniper Brandy", gr: "0.05l", price: 350 },
          { name: "Doja rakija", name_bg:"Доя ракия", name_ro:"Rachiu Doja", name_en:"Doja's Brandy", gr: "0.05l", price: 300 },
        ]
      },
      {
        title: "Stara Sokolova", title_en:"Stara Sokolova", title_bg:"Стара Соколова", title_ro:"Stara Sokolova",
        items: [
          { name: "Šljiva", name_bg:"Шлива", name_ro:"Țuică de prune", name_en:"Plum Brandy", gr: "0.05l", price: 350 },
          { name: "Dunja", name_bg:"Дюла", name_ro:"Rachiu de gutui", name_en:"Quince Brandy", gr: "0.05l", price: 350 },
          { name: "Viljamovka", name_bg:"Вилямовка", name_ro:"Rachiu de pere", name_en:"Pear Brandy", gr: "0.05l", price: 350 },
          { name: "Med", name_bg:"Медовина", name_ro:"Rachiu cu miere", name_en:"Honey Brandy", gr: "0.05l", price: 350 },
          { name: "Travka", name_bg:"Тревка", name_ro:"Rachiu din plante", name_en:"Herbal Brandy", gr: "0.05l", price: 350 },
        ]
      },
    ]
  },
  "viski-konjak": {
    label: "Viski i konjak", label_en:"Whisky & Cognac", label_bg:"Уиски и коняк", label_ro:"Whisky și coniac",
    groups: [
      {
        title: "Viski i burboni", title_en:"Whisky & Bourbon", title_bg:"Уиски и бърбън", title_ro:"Whisky și bourbon",
        items: [
          { name: "Ballantine's", name_en:"Ballantine's", name_bg:"Балантайнс", name_ro:"Ballantine's", gr: "0.05l", price: 300 },
          { name: "Johnnie Walker", name_en:"Johnnie Walker", name_bg:"Джони Уокър", name_ro:"Johnnie Walker", gr: "0.05l", price: 300 },
          { name: "Jameson", name_en:"Jameson", name_bg:"Джеймсън", name_ro:"Jameson", gr: "0.05l", price: 300 },
          { name: "Jack Daniel's", name_en:"Jack Daniel's", name_bg:"Джак Даниълс", name_ro:"Jack Daniel's", gr: "0.05l", price: 350 },
          { name: "Chivas Regal", name_en:"Chivas Regal", name_bg:"Чивас Ригъл", name_ro:"Chivas Regal", gr: "0.05l", price: 400 },
        ]
      },
      {
        title: "Konjak i brendi", title_en:"Cognac & Brandy", title_bg:"Коняк и бренди", title_ro:"Coniac și brandy",
        items: [
          { name: "Rubin Vinjak", name_en:"Rubin Vinjak Brandy", name_bg:"Рубин Виняк", name_ro:"Rubin Vinjak", gr: "0.05l", price: 200 },
          { name: "Rubin Vinjak 5", name_en:"Rubin Vinjak Brandy 5yo", name_bg:"Рубин Виняк 5", name_ro:"Rubin Vinjak 5", gr: "0.05l", price: 300 },
          { name: "Stock", name_en:"Stock Brandy", name_bg:"Сток", name_ro:"Stock", gr: "0.05l", price: 250 },
          { name: "Hennessy VS", name_en:"Hennessy VS", name_bg:"Хенеси VS", name_ro:"Hennessy VS", gr: "0.05l", price: 500 },
        ]
      },
      {
        title: "Biteri, vermut i likeri", title_en:"Bitters, Vermouth & Liqueurs", title_bg:"Горчиви, вермут и ликьори", title_ro:"Amare, vermut și lichioruri",
        items: [
          { name: "Gorki list", name_bg:"Горчив лист", name_ro:"Bitter din plante", name_en:"Gorki List (Bitter)", gr: "0.05l", price: 250 },
          { name: "Vermouth", name_en:"Vermouth", name_bg:"Вермут", name_ro:"Vermut", gr: "0.1l", price: 250 },
          { name: "Martini Bianco", name_en:"Martini Bianco", name_bg:"Мартини Бианко", name_ro:"Martini Bianco", gr: "0.1l", price: 300 },
          { name: "Jägermeister", name_en:"Jägermeister", name_bg:"Йегермайстер", name_ro:"Jägermeister", gr: "0.05l", price: 250 },
          { name: "Baileys", name_en:"Baileys", name_bg:"Бейлис", name_ro:"Baileys", gr: "0.05l", price: 350 },
          { name: "Campari", name_en:"Campari", name_bg:"Кампари", name_ro:"Campari", gr: "0.05l", price: 350 },
        ]
      },
      {
        title: "Bela pića", title_en:"White Spirits", title_bg:"Бели напитки", title_ro:"Băuturi albe",
        items: [
          { name: "Caribica beli rum", name_bg:"Карибика бял ром", name_ro:"Rom alb Caribica", name_en:"Caribica White Rum", gr: "0.05l", price: 220 },
          { name: "Ouzo 12", name_en:"Ouzo 12", name_bg:"Узо 12", name_ro:"Ouzo 12", gr: "0.05l", price: 220 },
          { name: "Mastika", name_bg:"Мастика", name_ro:"Mastică", name_en:"Mastika (Anise Spirit)", gr: "0.05l", price: 220 },
          { name: "Atlantik Vodka", name_bg:"Атлантик Водка", name_ro:"Vodcă Atlantik", name_en:"Atlantik Vodka", gr: "0.05l", price: 200 },
          { name: "Kings Gin", name_en:"Kings Gin", name_bg:"Кингс Джин", name_ro:"Kings Gin", gr: "0.05l", price: 250 },
        ]
      },
    ]
  },
  "piva": {
    label: "Piva", label_en:"Beers", label_bg:"Бири", label_ro:"Beri",
    groups: [
      {
        title: "Piva", title_en:"Beers", title_bg:"Бири", title_ro:"Beri",
        items: [
          { name: "Niško", name_bg:"Нишко пиво", name_ro:"Bere Niško", name_en:"Niško", gr: "0.5l", price: 220 },
          { name: "Niško", name_bg:"Нишко пиво", name_ro:"Bere Niško", name_en:"Niško", gr: "0.33l", price: 200 },
          { name: "Zaječarsko", name_bg:"Заечарско пиво", name_ro:"Bere Zaječarsko", name_en:"Zaječarsko", gr: "0.5l", price: 200 },
          { name: "Laško", name_bg:"Лашко пиво", name_ro:"Bere Laško", name_en:"Laško", gr: "0.5l", price: 220 },
          { name: "Nikšićko", name_bg:"Никшићко пиво", name_ro:"Bere Nikšićko", name_en:"Nikšićko", gr: "0.5l", price: 220 },
          { name: "Birra Moretti", name_en:"Birra Moretti", name_bg:"Бира Морети", name_ro:"Birra Moretti", gr: "0.5l", price: 250 },
          { name: "Heineken", name_en:"Heineken", name_bg:"Хайнекен", name_ro:"Heineken", gr: "0.4l", price: 240 },
          { name: "Heineken", name_en:"Heineken", name_bg:"Хайнекен", name_ro:"Heineken", gr: "0.25l", price: 250 },
          { name: "Heineken bezalkoholno", name_bg:"Хайнекен безалкохолна", name_ro:"Heineken fără alcool", name_en:"Heineken Non-Alcoholic", gr: "0.33l", price: 250 },
        ]
      },
      {
        title: "Piva na točenje", title_en:"Draft Beer", title_bg:"Наливна бира", title_ro:"Bere la halbă",
        items: [
          { name: "Tuborg", name_en:"Tuborg", name_bg:"Туборг", name_ro:"Tuborg", gr: "0.33l", price: 250 },
          { name: "Tuborg", name_en:"Tuborg", name_bg:"Туборг", name_ro:"Tuborg", gr: "0.5l", price: 300 },
          { name: "Heineken", name_en:"Heineken", name_bg:"Хайнекен", name_ro:"Heineken", gr: "0.25l", price: 250 },
          { name: "Heineken", name_en:"Heineken", name_bg:"Хайнекен", name_ro:"Heineken", gr: "0.35l", price: 300 },
        ]
      },
    ]
  },
  "bezalkoholna": {
    label: "Bezalkoholna pića", label_en:"Soft Drinks", label_bg:"Безалкохолни напитки", label_ro:"Băuturi răcoritoare",
    groups: [
      {
        title: "Negazirani sokovi", title_en:"Still Juices", title_bg:"Негазирани сокове", title_ro:"Sucuri plate",
        items: [
          { name: "Gusto sokovi", name_en:"Gusto Juices", name_bg:"Сокове Gusto", name_ro:"Sucuri Gusto", sub: "Breskva, narandža, jabuka, jagoda, borovnica", sub_en:"Peach, orange, apple, strawberry, blueberry", sub_bg:"Праскова, портокал, ябълка, ягода, боровинка", sub_ro:"Piersică, portocală, măr, căpșună, afine", gr: "0.25l", price: 200 },
          { name: "Ledeni čaj", name_bg:"Студен чай", name_ro:"Ceai rece", name_en:"Iced Tea", gr: "0.33l", price: 200 },
        ]
      },
      {
        title: "Gazirani sokovi", title_en:"Sodas", title_bg:"Газирани напитки", title_ro:"Băuturi carbogazoase",
        items: [
          { name: "Sprite", name_en:"Sprite", name_bg:"Спрайт", name_ro:"Sprite", gr: "0.33l", price: 200 },
          { name: "Schweppes Bitter Lemon", name_en:"Schweppes Bitter Lemon", name_bg:"Швепс Битер Лимон", name_ro:"Schweppes Bitter Lemon", gr: "0.33l", price: 200 },
          { name: "Schweppes Tonic Water", name_en:"Schweppes Tonic Water", name_bg:"Швепс Тоник", name_ro:"Schweppes Tonic", gr: "0.33l", price: 200 },
          { name: "Coca Cola / Coca Cola Zero", name_en:"Coca-Cola / Coca-Cola Zero", name_bg:"Кока Кола / Кока Кола Зеро", name_ro:"Coca Cola / Coca Cola Zero", gr: "0.33l", price: 200 },
          { name: "Pepsi / Pepsi Zero", name_en:"Pepsi / Pepsi Zero", name_bg:"Пепси / Пепси Зеро", name_ro:"Pepsi / Pepsi Zero", gr: "0.33l", price: 200 },
          { name: "Fanta", name_en:"Fanta", name_bg:"Фанта", name_ro:"Fanta", gr: "0.33l", price: 200 },
          { name: "Orangina", name_en:"Orangina", name_bg:"Оранджина", name_ro:"Orangina", gr: "0.25l", price: 250 },
        ]
      },
      {
        title: "Vode", title_en:"Water", title_bg:"Води", title_ro:"Apă",
        items: [
          { name: "Aqua Viva negazirana", name_bg:"Аква Вива негазирана", name_ro:"Aqua Viva plată", name_en:"Aqua Viva Still", gr: "0.25l", price: 150 },
          { name: "Aqua Viva negazirana", name_bg:"Аква Вива негазирана", name_ro:"Aqua Viva plată", name_en:"Aqua Viva Still", gr: "1.0l", price: 220 },
          { name: "Rosa negazirana", name_bg:"Роса негазирана", name_ro:"Rosa plată", name_en:"Rosa Still Water", gr: "0.75l", price: 250 },
          { name: "Knjaz gazirana", name_bg:"Княз газирана", name_ro:"Knjaz carbogazoasă", name_en:"Knjaz Sparkling", gr: "0.25l", price: 150 },
          { name: "Knjaz gazirana", name_bg:"Княз газирана", name_ro:"Knjaz carbogazoasă", name_en:"Knjaz Sparkling", gr: "1.0l", price: 200 },
          { name: "Knjaz limun", name_bg:"Княз лимон", name_ro:"Knjaz cu lămâie", name_en:"Knjaz Lemon", gr: "0.33l", price: 180 },
          { name: "Heba gazirana", name_bg:"Хеба газирана", name_ro:"Heba carbogazoasă", name_en:"Heba Sparkling", gr: "1.0l", price: 200 },
          { name: "Rommerquelle", name_en:"Rommerquelle", name_bg:"Ромерквеле", name_ro:"Rommerquelle", gr: "0.33l", price: 200 },
        ]
      },
      {
        title: "Sveže ceđeni sokovi", title_en:"Fresh Juices", title_bg:"Свежо изцедени сокове", title_ro:"Sucuri proaspete",
        items: [
          { name: "Limunada", name_bg:"Лимонада", name_ro:"Limonadă", name_en:"Lemonade", price: 200 },
          { name: "Ceđena narandža", name_bg:"Прясно изцеден портокал", name_ro:"Portocale stoarse", name_en:"Fresh Orange Juice", price: 300 },
        ]
      },
    ]
  },
  "topli-napici": {
    label: "Topli i energetski napici", label_en:"Hot & Energy Drinks", label_bg:"Топли и енергийни напитки", label_ro:"Băuturi calde și energizante",
    groups: [
      {
        title: "Topli napici", title_en:"Hot Drinks", title_bg:"Топли напитки", title_ro:"Băuturi calde",
        items: [
          { name: "Čaj", name_bg:"Чай", name_ro:"Ceai", name_en:"Tea", price: 150 },
          { name: "Domaća kafa", name_bg:"Домашно кафе", name_ro:"Cafea tradițională", name_en:"Domestic Coffee", price: 150 },
          { name: "Espreso bez mleka", name_bg:"Еспресо без мляко", name_ro:"Espresso fără lapte", name_en:"Espresso", price: 180 },
          { name: "Espreso sa mlekom", name_bg:"Еспресо с мляко", name_ro:"Espresso cu lapte", name_en:"Espresso with Milk", price: 220 },
          { name: "Americano", name_en:"Americano", name_bg:"Американо", name_ro:"Americano", price: 180 },
          { name: "Macchiato", name_en:"Macchiato", name_bg:"Макиато", name_ro:"Macchiato", price: 200 },
          { name: "Cappuccino", name_en:"Cappuccino", name_bg:"Капучино", name_ro:"Cappuccino", price: 220 },
          { name: "Nes kafa", name_bg:"Нес кафе", name_ro:"Cafea instant", name_en:"Instant Coffee", price: 200 },
          { name: "Topla čokolada", name_bg:"Топъл шоколад", name_ro:"Ciocolată caldă", name_en:"Hot Chocolate", price: 250 },
        ]
      },
      {
        title: "Energetski napici", title_en:"Energy Drinks", title_bg:"Енергийни напитки", title_ro:"Băuturi energizante",
        items: [
          { name: "Guarana", name_en:"Guarana Energy Drink", name_bg:"Гуарана", name_ro:"Guarana", price: 220 },
          { name: "Somersby", name_en:"Somersby Cider", name_bg:"Съмърсби", name_ro:"Somersby", price: 250 },
        ]
      },
    ]
  },
};

/* ---------- VINSKA KARTA ---------- */
const VINA = {
  "penusava": {
    "label": "Penušava",
    "label_en": "Sparkling",
    "label_bg": "Пенливи",
    "label_ro": "Spumante",
    "groups": [
      {
        "title": "Penušava vina",
        "title_en": "Sparkling wines",
        "title_bg": "Пенливи вина",
        "title_ro": "Vinuri spumante",
        "items": [
          {
            "name": "Kovačević, Fresco Bianco",
            "price": 2000,
            "gr": "0.75l",
            "sub": "Lagano penušavo vino stvoreno od najkvalitetnijeg grožđa Italijanskog rieslinga, Župljanke i Neoplante. Izuzetno aromatično, na jeziku kompleksno, umereno punoće, sa dugom završnicom u kojoj se prepliću arome tropskog i stonog voća.",
            "sub_en": "Light sparkling wine made from the finest Italian Riesling, Župljanka and Neoplanta grapes. Exceptionally aromatic and complex on the palate, medium-bodied, with a long finish where tropical and table-fruit aromas intertwine.",
            "sub_bg": "Леко пенливо вино, създадено от най-качественото грозде Италиански ризлинг, Župljanka и Neoplanta. Изключително ароматно, комплексно на вкус, с умерена плътност и дълъг финал, в който се преплитат аромати на тропически и десертни плодове.",
            "sub_ro": "Vin spumant ușor, obținut din cei mai buni struguri de Riesling Italico, Župljanka și Neoplanta. Extrem de aromat, complex în gură, cu corp mediu și un final lung în care se împletesc aromele de fructe tropicale și de fructe de masă."
          },
          {
            "name": "Kovačević, Fresco Rose",
            "price": 2000,
            "gr": "0.75l",
            "sub": "Lagano, sveže penušavo vino napravljeno od sorti grožđa Muscat Hamburg, Probus i Vranac. Sveže i hrskavo vino koje nudi intenzivan i svež miris malina, zrelog nara i jagoda. U ustima sveže i hrskavo, snažnih voćnih impresija u završnici.",
            "sub_en": "Light, fresh sparkling wine made from the Muscat Hamburg, Probus and Vranac grape varieties. Fresh and crisp, with an intense, fresh aroma of raspberries, ripe pomegranate and strawberries. On the palate fresh and crisp, with strong fruity impressions on the finish.",
            "sub_bg": "Леко, свежо пенливо вино, направено от сортовете грозде Muscat Hamburg, Probus и Vranac. Свежо и хрупкаво вино с наситен и свеж аромат на малини, зрял нар и ягоди. В устата свежо и хрупкаво, със силни плодови впечатления във финала.",
            "sub_ro": "Vin spumant ușor și proaspăt, realizat din soiurile Muscat Hamburg, Probus și Vranac. Proaspăt și crocant, cu un aer intens și proaspăt de zmeură, rodie coaptă și căpșuni. În gură proaspăt și crocant, cu impresii fructate puternice în final."
          }
        ]
      }
    ]
  },
  "bela": {
    "label": "Bela",
    "label_en": "White",
    "label_bg": "Бели",
    "label_ro": "Albe",
    "groups": [
      {
        "title": "Bela vina",
        "title_en": "White wines",
        "title_bg": "Бели вина",
        "title_ro": "Vinuri albe",
        "items": [
          {
            "name": "Stari dani, Aber",
            "price": 1800,
            "gr": "0.75l",
            "sub": "Sauvignon Blanc — Suvo belo vino sa aromama zrelog voća, harizmatičnog ukusa i mirisa.",
            "sub_en": "Sauvignon Blanc — Dry white wine with aromas of ripe fruit, with a charismatic taste and bouquet.",
            "sub_bg": "Sauvignon Blanc — Сухо бяло вино с аромати на зрели плодове, с харизматичен вкус и мирис.",
            "sub_ro": "Sauvignon Blanc — Vin alb sec cu arome de fructe coapte, cu gust și parfum carismatic."
          },
          {
            "name": "Matalj, Terasa Sauvignon Blanc",
            "price": 2400,
            "gr": "0.75l",
            "sub": "Sauvignon Blanc — Suvo belo vino slamnato žute boje. Sveže, skladnog aromatskog kompleksa breze, zelenog paradajza, tropskog voća, zove, breskve i citrusa. Balansiranih je kiselina sa voćnom završnicom.",
            "sub_en": "Sauvignon Blanc — Dry white wine of a straw-yellow colour. Fresh, with a harmonious aromatic complex of birch, green tomato, tropical fruit, elderflower, peach and citrus. Balanced acidity with a fruity finish.",
            "sub_bg": "Sauvignon Blanc — Сухо бяло вино със сламеножълт цвят. Свежо, с хармоничен ароматен комплекс от бреза, зелен домат, тропически плодове, бъз, праскова и цитрусови. Балансирани киселини и плодов финал.",
            "sub_ro": "Sauvignon Blanc — Vin alb sec de culoare galben-pai. Proaspăt, cu un complex aromatic armonios de mesteacăn, roșie verde, fructe tropicale, soc, piersică și citrice. Aciditate echilibrată și un final fructat."
          },
          {
            "name": "Spasić, Tamjanika",
            "price": 1800,
            "gr": "0.75l",
            "sub": "Tamjanika — Suvo belo vino koje odlikuje snažan ukus izvorne tamjanike sa aromama egzotičnog voća.",
            "sub_en": "Tamjanika — Dry white wine marked by the strong taste of authentic Tamjanika with aromas of exotic fruit.",
            "sub_bg": "Tamjanika — Сухо бяло вино, отличаващо се със силния вкус на автентична Tamjanika с аромати на екзотични плодове.",
            "sub_ro": "Tamjanika — Vin alb sec caracterizat de gustul puternic al soiului autentic Tamjanika, cu arome de fructe exotice."
          },
          {
            "name": "Aleksandrović, Trijumf selekcija",
            "price": 3000,
            "gr": "0.75l",
            "sub": "Sauvignon Blanc, Rizling — Suvo belo vino snažne i kremaste strukture, voćnog mineralnog karaktera. Raskošan buke, prepun je osvežavajućeg citrusnog voća sa delikatnim notama zove, suve trave i začinskog bilja.",
            "sub_en": "Sauvignon Blanc, Rizling — Dry white wine with a powerful, creamy structure and a fruity, mineral character. A lavish bouquet full of refreshing citrus fruit with delicate notes of elderflower, dry grass and herbs.",
            "sub_bg": "Sauvignon Blanc, Rizling — Сухо бяло вино със силна и кремообразна структура, плодов минерален характер. Богат букет, пълен със свежи цитрусови плодове и деликатни нотки на бъз, суха трева и подправъчни билки.",
            "sub_ro": "Sauvignon Blanc, Rizling — Vin alb sec cu structură puternică și cremoasă, cu caracter fructat și mineral. Buchet generos, plin de citrice răcoritoare, cu note delicate de soc, iarbă uscată și ierburi aromatice."
          },
          {
            "name": "Kovačević, Chardonnay",
            "price": 2200,
            "gr": "0.75l",
            "sub": "Chardonnay — Suvo belo vino originalnog stila. Prepoznatljiv po aromama tropskog voća i elegantnim tonovima citrusa.",
            "sub_en": "Chardonnay — Dry white wine of original style. Recognisable by its tropical fruit aromas and elegant citrus tones.",
            "sub_bg": "Chardonnay — Сухо бяло вино с оригинален стил. Разпознаваемо по ароматите на тропически плодове и елегантните цитрусови тонове.",
            "sub_ro": "Chardonnay — Vin alb sec cu stil original. Recunoscut după aromele de fructe tropicale și tonurile elegante de citrice."
          },
          {
            "name": "Zvonko Bogdan, 8 tamburaša",
            "price": 2000,
            "gr": "0.75l",
            "sub": "Sauvignon Blanc, Chardonnay, Pinot Blanc, Muscat — Suvo belo vino raskošnog bukea sa aromama breskve i dunje, obogaćeno nežnim mirisima livadskog cveća.",
            "sub_en": "Sauvignon Blanc, Chardonnay, Pinot Blanc, Muscat — Dry white wine with a lavish bouquet of peach and quince aromas, enriched with delicate scents of meadow flowers.",
            "sub_bg": "Sauvignon Blanc, Chardonnay, Pinot Blanc, Muscat — Сухо бяло вино с богат букет от аромати на праскова и дюля, обогатено с нежни миризми на ливадни цветя.",
            "sub_ro": "Sauvignon Blanc, Chardonnay, Pinot Blanc, Muscat — Vin alb sec cu un buchet generos de arome de piersică și gutui, îmbogățit cu parfumuri delicate de flori de câmp."
          },
          {
            "name": "Tikveš, Tamjanika",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Tamjanika — Polusuvo belo vino intenzivne muskatne arome, sa notama slatkih začina, sitnog cveća i južnog voća, naročito mandarine. Srednjeg tela, slatkastog mirisa.",
            "sub_en": "Tamjanika — Medium-dry white wine with an intense muscat aroma, with notes of sweet spices, small flowers and southern fruit, especially mandarin. Medium-bodied, with a sweetish bouquet.",
            "sub_bg": "Tamjanika — Полусухо бяло вино с интензивен мускатов аромат, с нотки на сладки подправки, дребни цветя и южни плодове, особено мандарина. Със средно тяло и сладникав аромат.",
            "sub_ro": "Tamjanika — Vin alb demisec cu aromă intensă de muscat, cu note de condimente dulci, flori mici și fructe sudice, în special mandarină. Corp mediu, parfum dulceag."
          },
          {
            "name": "Tikveš, Alexandria belo",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Rizling — Polusuvo belo vino prozirne zeleno-žute boje. Karakterističnog je mirisa i voćnog karaktera kojim dominiraju citrusi, sa umerenim i slatkastim ukusom.",
            "sub_en": "Rizling — Medium-dry white wine of a clear green-yellow colour. Characteristic aroma and fruity character dominated by citrus, with a moderate, slightly sweet taste.",
            "sub_bg": "Rizling — Полусухо бяло вино с прозрачен зеленикаво-жълт цвят. С характерен аромат и плодов характер, в който доминират цитрусовите плодове, с умерен и сладникав вкус.",
            "sub_ro": "Rizling — Vin alb demisec de culoare galben-verzuie, limpede. Aromă caracteristică și caracter fructat în care domină citricele, cu gust moderat și ușor dulceag."
          },
          {
            "name": "Plantaže 13. Jul, Krstač",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Krstač — Suvo belo vino sa kompleksnim mirisom, voćnog karaktera sa aromama breskve i kruške.",
            "sub_en": "Krstač — Dry white wine with a complex aroma and fruity character with notes of peach and pear.",
            "sub_bg": "Krstač — Сухо бяло вино със сложен аромат и плодов характер с нотки на праскова и круша.",
            "sub_ro": "Krstač — Vin alb sec cu aromă complexă și caracter fructat, cu arome de piersică și pară."
          },
          {
            "name": "Plantaže 13. Jul, Chardonnay",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Chardonnay — Suvo belo vino čiji je buke prepoznatljiv po voćnim aromama zelene kruške i tropskog voća. Na ukusu harmonično sa izrazito svežim voćnim kiselinama.",
            "sub_en": "Chardonnay — Dry white wine whose bouquet is recognisable by fruity aromas of green pear and tropical fruit. Harmonious on the palate with distinctly fresh fruity acidity.",
            "sub_bg": "Chardonnay — Сухо бяло вино, чийто букет се разпознава по плодовите аромати на зелена круша и тропически плодове. На вкус хармонично с изразително свежи плодови киселини.",
            "sub_ro": "Chardonnay — Vin alb sec al cărui buchet se recunoaște prin aromele fructate de pară verde și fructe tropicale. În gură armonios, cu aciditate fructată distinct proaspătă."
          },
          {
            "name": "Kozlović, Malvazija",
            "price": 3800,
            "gr": "0.75l",
            "sub": "Malvazija Istarska — Suvo belo vino, bledo limunske boje. Miris je umerenog intenziteta sa aromama zrelog žutog voća poput breskvi i limuna. Umerenog je tela i izbalansiranog blagog ukusa.",
            "sub_en": "Malvazija Istarska — Dry white wine of a pale lemon colour. Aroma of moderate intensity with notes of ripe yellow fruit such as peaches and lemon. Medium-bodied, with a balanced, mild taste.",
            "sub_bg": "Malvazija Istarska — Сухо бяло вино с бледо лимонен цвят. Ароматът е с умерена интензивност, с нотки на зрели жълти плодове като праскови и лимон. Със средно тяло и балансиран мек вкус.",
            "sub_ro": "Malvazija Istarska — Vin alb sec de culoare galben-lămâie pal. Aroma de intensitate moderată, cu note de fructe galbene coapte precum piersica și lămâia. Corp mediu și gust blând, echilibrat."
          }
        ]
      }
    ]
  },
  "roze": {
    "label": "Rose",
    "label_en": "Rosé",
    "label_bg": "Розе",
    "label_ro": "Rosé",
    "groups": [
      {
        "title": "Rose vina",
        "title_en": "Rosé wines",
        "title_bg": "Розе вина",
        "title_ro": "Vinuri rosé",
        "items": [
          {
            "name": "Stari Dani, Kalabalak",
            "price": 1800,
            "gr": "0.75l",
            "sub": "Pinot Noir — Suvo roze vino, voćnog karaktera i prijatnih aroma zrelog voća.",
            "sub_en": "Pinot Noir — Dry rosé wine with a fruity character and pleasant aromas of ripe fruit.",
            "sub_bg": "Pinot Noir — Сухо розе вино с плодов характер и приятни аромати на зрели плодове.",
            "sub_ro": "Pinot Noir — Vin rosé sec cu caracter fructat și arome plăcute de fructe coapte."
          },
          {
            "name": "Matalj, Dušica",
            "price": 2000,
            "gr": "0.75l",
            "sub": "Game, Merlot, Cabernet Sauvignon — Suvo vino nežne ružičaste boje, diskretnih aroma jagoda, ribizli i malina. Puno, hrskavih kiselina, zaokruženo i uravnoteženo.",
            "sub_en": "Game, Merlot, Cabernet Sauvignon — Dry wine of a delicate pink colour, with discreet aromas of strawberries, currants and raspberries. Full, with crisp acidity, rounded and balanced.",
            "sub_bg": "Game, Merlot, Cabernet Sauvignon — Сухо вино с нежен розов цвят, с дискретни аромати на ягоди, касис и малини. Пълно, с хрупкави киселини, заоблено и уравновесено.",
            "sub_ro": "Game, Merlot, Cabernet Sauvignon — Vin sec de culoare roz delicată, cu arome discrete de căpșuni, coacăze și zmeură. Plin, cu aciditate crocantă, rotunjit și echilibrat."
          },
          {
            "name": "Ivanović, Petite Rose",
            "price": 1800,
            "gr": "0.75l",
            "sub": "Prokupac, Pinot Noir — Vino svetlo crvene boje i vrlo nežnog ukusa koji podseća na jagode. Prijatne kiselosti.",
            "sub_en": "Prokupac, Pinot Noir — Wine of a light red colour and a very delicate taste reminiscent of strawberries. Pleasant acidity.",
            "sub_bg": "Prokupac, Pinot Noir — Вино със светлочервен цвят и много нежен вкус, напомнящ на ягоди. Приятна киселинност.",
            "sub_ro": "Prokupac, Pinot Noir — Vin de culoare roșu deschis și gust foarte delicat care amintește de căpșuni. Aciditate plăcută."
          },
          {
            "name": "Aleksandrović, Varijanta",
            "price": 2100,
            "gr": "0.75l",
            "sub": "Muscat Hamburg — Rose vino upečatljivog mirisa šumskih jagoda, sa tonovima divlje ruže, ratluka i slatkih začina. Osvežavajuće, voćno, veoma pitko, sa dugom aromatičnom završnicom.",
            "sub_en": "Muscat Hamburg — Rosé wine with a striking aroma of wild strawberries, with tones of wild rose, Turkish delight and sweet spices. Refreshing, fruity, very easy to drink, with a long aromatic finish.",
            "sub_bg": "Muscat Hamburg — Розе вино с впечатляващ аромат на горски ягоди, с тонове на дива роза, локум и сладки подправки. Освежаващо, плодово, много лесно за пиене, с дълъг ароматен финал.",
            "sub_ro": "Muscat Hamburg — Vin rosé cu aromă marcantă de fragi de pădure, cu tonuri de trandafir sălbatic, rahat și condimente dulci. Răcoritor, fructat, foarte ușor de băut, cu un final aromatic lung."
          },
          {
            "name": "Kovačević, Rosetto",
            "price": 2000,
            "gr": "0.75l",
            "sub": "Cabernet Sauvignon — Suvo rose vino dubokih višeslojnih aroma, punog, sočnog ukusa. Osvežavajuće i pitko sa aromama šumskog voća.",
            "sub_en": "Cabernet Sauvignon — Dry rosé wine with deep, multilayered aromas and a full, juicy taste. Refreshing and easy to drink, with aromas of forest fruit.",
            "sub_bg": "Cabernet Sauvignon — Сухо розе вино с дълбоки многопластови аромати и пълен, сочен вкус. Освежаващо и леко за пиене с аромати на горски плодове.",
            "sub_ro": "Cabernet Sauvignon — Vin rosé sec cu arome profunde, pe mai multe straturi, și gust plin, suculent. Răcoritor și ușor de băut, cu arome de fructe de pădure."
          },
          {
            "name": "Tikveš, Rose",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Kratosija, Vranac — Polusuvo rose vino. Odlikuje se mirisima sitnog crvenog voća i nežnim cvetnim notama. Ukus je prijatan, dobro izbalansiran i osvežavajuć.",
            "sub_en": "Kratosija, Vranac — Medium-dry rosé wine. Characterised by aromas of small red fruit and delicate floral notes. The taste is pleasant, well balanced and refreshing.",
            "sub_bg": "Kratosija, Vranac — Полусухо розе вино. Отличава се с аромати на дребни червени плодове и нежни цветни нотки. Вкусът е приятен, добре балансиран и освежаващ.",
            "sub_ro": "Kratosija, Vranac — Vin rosé demisec. Se remarcă prin arome de fructe roșii mici și note florale delicate. Gustul este plăcut, bine echilibrat și răcoritor."
          },
          {
            "name": "Plantaže 13. Jul, Rose",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Vranac, Cabernet Sauvignon, Grenache — Lepršavo, elegantno suvo vino. Kiseline su blage, voćne i ostavljaju utisak prijatne svežine. Na završnici osvežavajući ukus malina.",
            "sub_en": "Vranac, Cabernet Sauvignon, Grenache — A light, elegant dry wine. The acidity is gentle, fruity and leaves an impression of pleasant freshness. A refreshing raspberry taste on the finish.",
            "sub_bg": "Vranac, Cabernet Sauvignon, Grenache — Леко, елегантно сухо вино. Киселините са меки, плодови и оставят усещане за приятна свежест. На финала освежаващ вкус на малини.",
            "sub_ro": "Vranac, Cabernet Sauvignon, Grenache — Vin sec ușor și elegant. Acizii sunt blânzi, fructați și lasă o impresie de prospețime plăcută. În final, un gust răcoritor de zmeură."
          }
        ]
      }
    ]
  },
  "crvena": {
    "label": "Crvena",
    "label_en": "Red",
    "label_bg": "Червени",
    "label_ro": "Roșii",
    "groups": [
      {
        "title": "Crvena vina",
        "title_en": "Red wines",
        "title_bg": "Червени вина",
        "title_ro": "Vinuri roșii",
        "items": [
          {
            "name": "Stari dani, Dert",
            "price": 1800,
            "gr": "0.75l",
            "sub": "Cabernet Sauvignon, Merlot — Suvo crveno vino odležalo u bariku, sa aromama bobičastog šumskog voća i hrasta.",
            "sub_en": "Cabernet Sauvignon, Merlot — Dry red wine aged in barrique, with aromas of forest berries and oak.",
            "sub_bg": "Cabernet Sauvignon, Merlot — Сухо червено вино, отлежало в бъчва, с аромати на горски плодове и дъб.",
            "sub_ro": "Cabernet Sauvignon, Merlot — Vin roșu sec maturat în baric, cu arome de fructe de pădure și stejar."
          },
          {
            "name": "Matalj, Kremen",
            "price": 3000,
            "gr": "0.75l",
            "sub": "Cabernet Sauvignon — Suvo crveno vino zagasito rubin boje, odležavalo u bariku. Zrelih aroma crnih ribizli, kupina, sa diskretnim tonom hrastovine. Umereno puno sa finom taninskom strukturom.",
            "sub_en": "Cabernet Sauvignon — Dry red wine of a deep ruby colour, aged in barrique. Ripe aromas of blackcurrant and blackberry, with a discreet oak tone. Moderately full with a fine tannic structure.",
            "sub_bg": "Cabernet Sauvignon — Сухо червено вино с наситен рубинен цвят, отлежавало в бъчва. Зрели аромати на черен касис и къпини, с дискретен тон на дъб. Умерено пълно с фина танинова структура.",
            "sub_ro": "Cabernet Sauvignon — Vin roșu sec de culoare rubin închis, maturat în baric. Arome coapte de coacăze negre și mure, cu un ton discret de stejar. Moderat plin, cu structură tanică fină."
          },
          {
            "name": "Manastir Bukovo, Filigran Cabernet Sauvignon",
            "price": 2500,
            "gr": "0.75l",
            "sub": "Cabernet Sauvignon — Suvo crveno vino, intenzivnog mirisa ljubičice koji dugo traje. Ukus je bogat ekstraktivan sa voćnim kiselinama, izraženim taninima i finom vanilinskom završnicom hrastovine koji ovom vinu daju epitet velikog vina.",
            "sub_en": "Cabernet Sauvignon — Dry red wine with an intense, long-lasting aroma of violet. The taste is rich and extractive, with fruity acidity, pronounced tannins and a fine vanilla oak finish that give this wine the epithet of a great wine.",
            "sub_bg": "Cabernet Sauvignon — Сухо червено вино с интензивен, дълготраен аромат на теменужка. Вкусът е богат, екстрактивен, с плодови киселини, изразени танини и фин ванилов дъбов финал, които дават на това вино епитета голямо вино.",
            "sub_ro": "Cabernet Sauvignon — Vin roșu sec cu aromă intensă și persistentă de violetă. Gustul este bogat, extractiv, cu aciditate fructată, taninuri pronunțate și un final fin de vanilie și stejar, care îi conferă epitetul de vin mare."
          },
          {
            "name": "Izba, Merlot",
            "price": 2100,
            "gr": "0.75l",
            "sub": "Merlot — Suvo crveno vino, izraženog voćnog mirisa sa aromama domaćeg džema od šljiva i prezrelih trešanja.",
            "sub_en": "Merlot — Dry red wine with a pronounced fruity aroma, with notes of homemade plum jam and overripe cherries.",
            "sub_bg": "Merlot — Сухо червено вино с изразен плодов аромат с нотки на домашно сливово сладко и презрели череши.",
            "sub_ro": "Merlot — Vin roșu sec cu aromă fructată pronunțată, cu note de dulceață casnică de prune și cireșe prea coapte."
          },
          {
            "name": "Ivanović, Prokupac",
            "price": 1800,
            "gr": "0.75l",
            "sub": "Suvo crveno vino od istoimene autohtone sorte, tamno crvene boje, kompleksne arome i punog tela.",
            "sub_en": "Dry red wine made from the indigenous variety of the same name, dark red in colour, with a complex aroma and full body.",
            "sub_bg": "Сухо червено вино от едноименния автохтонен сорт, тъмночервено на цвят, със сложен аромат и пълно тяло.",
            "sub_ro": "Vin roșu sec din soiul autohton cu același nume, de culoare roșu închis, cu aromă complexă și corp plin."
          },
          {
            "name": "Radovanović, Cabernet Sauvignon",
            "price": 1900,
            "gr": "0.75l",
            "sub": "Cabernet Sauvignon — Suvo crveno vino rubin crvene boje. Izražen sortni miris sa dodatnim notama zrele višnje, trešnje i kupine.",
            "sub_en": "Cabernet Sauvignon — Dry red wine of a ruby-red colour. A pronounced varietal aroma with additional notes of ripe sour cherry, cherry and blackberry.",
            "sub_bg": "Cabernet Sauvignon — Сухо червено вино с рубиненочервен цвят. Изразен сортов аромат с допълнителни нотки на зряла вишна, череша и къпина.",
            "sub_ro": "Cabernet Sauvignon — Vin roșu sec de culoare roșu-rubiniu. Aromă varietală pronunțată, cu note suplimentare de vișină coaptă, cireașă și mură."
          },
          {
            "name": "Kovačević, Aurelijus",
            "price": 2500,
            "gr": "0.75l",
            "sub": "Cabernet Sauvignon, Merlot — Suvo crveno vino tamno crvene boje i guste strukture. Izuzetno kompleksno sa izraženim mirisom hrasta, blagih kiselina i usklađenih tanina.",
            "sub_en": "Cabernet Sauvignon, Merlot — Dry red wine of a dark red colour and dense structure. Exceptionally complex, with a pronounced oak aroma, gentle acidity and harmonious tannins.",
            "sub_bg": "Cabernet Sauvignon, Merlot — Сухо червено вино с тъмночервен цвят и гъста структура. Изключително сложно, с изразен аромат на дъб, меки киселини и хармонични танини.",
            "sub_ro": "Cabernet Sauvignon, Merlot — Vin roșu sec de culoare roșu închis și structură densă. Excepțional de complex, cu aromă pronunțată de stejar, aciditate blândă și taninuri armonioase."
          },
          {
            "name": "Tikveš, T'ga za jug",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Vranac — Polusuvo vino purpurno crvene boje sa mirisom prezrelih višanja, šljiva i suvog grožđa. Punog i mekog ukusa.",
            "sub_en": "Vranac — Medium-dry wine of a purple-red colour with an aroma of overripe sour cherries, plums and raisins. Full and soft on the palate.",
            "sub_bg": "Vranac — Полусухо вино с пурпурночервен цвят с аромат на презрели вишни, сливи и стафиди. С пълен и мек вкус.",
            "sub_ro": "Vranac — Vin demisec de culoare roșu-purpuriu, cu aromă de vișine prea coapte, prune și stafide. Gust plin și moale."
          },
          {
            "name": "Plantaže 13. Jul, Vranac",
            "price": 1500,
            "gr": "0.75l",
            "sub": "Vranac — Suvo crveno vino intenzivne rubin boje. Na mirisu i ukusu podseća na zrele višnje, tamno šumsko voće i suve šljive. Na ukusu puno. Skladnih kiselina.",
            "sub_en": "Vranac — Dry red wine of an intense ruby colour. In aroma and taste it recalls ripe sour cherries, dark forest fruit and dried plums. Full on the palate, with harmonious acidity.",
            "sub_bg": "Vranac — Сухо червено вино с наситен рубинен цвят. По аромат и вкус напомня зрели вишни, тъмни горски плодове и сушени сливи. Пълно на вкус, с хармонични киселини.",
            "sub_ro": "Vranac — Vin roșu sec de culoare rubin intens. La aromă și gust amintește de vișine coapte, fructe de pădure închise și prune uscate. Plin în gură, cu acizi armonioși."
          },
          {
            "name": "Plantaže 13. Jul, Vranac Pro Corde",
            "price": 2000,
            "gr": "0.75l",
            "sub": "Vranac — Suvo crveno vino tamne crvene boje sa izraženim mirisima crnog bobičastog voća.",
            "sub_en": "Vranac — Dry red wine of a dark red colour with pronounced aromas of black berry fruit.",
            "sub_bg": "Vranac — Сухо червено вино с тъмночервен цвят с изразени аромати на черни горски плодове.",
            "sub_ro": "Vranac — Vin roșu sec de culoare roșu închis, cu arome pronunțate de fructe negre de pădure."
          }
        ]
      }
    ]
  },
  "ostala": {
    "label": "Litarska i mala",
    "label_en": "By the litre & small",
    "label_bg": "На литър и малки",
    "label_ro": "La litru și mici",
    "groups": [
      {
        "title": "Litarska vina",
        "title_en": "Wines by the litre",
        "title_bg": "Вина на литър",
        "title_ro": "Vinuri la litru",
        "items": [
          {
            "name": "Tikveš, Smederevka",
            "price": 1200,
            "gr": "1l"
          },
          {
            "name": "Plantaže 13. Jul, Krstač",
            "price": 1200,
            "gr": "1l"
          },
          {
            "name": "Tikveš, Rose",
            "price": 1200,
            "gr": "1l"
          },
          {
            "name": "Plantaže 13. Jul, Vranac",
            "price": 1200,
            "gr": "1l"
          }
        ]
      },
      {
        "title": "Mala vina",
        "title_en": "Small-bottle wines",
        "title_bg": "Вина в малки бутилки",
        "title_ro": "Vinuri la sticle mici",
        "items": [
          {
            "name": "Tikveš, Tamjanika",
            "price": 400,
            "gr": "0.187l"
          },
          {
            "name": "Plantaže 13. Jul, Chardonnay",
            "price": 300,
            "gr": "0.187l"
          },
          {
            "name": "Tikveš, Aleksandria belo",
            "price": 300,
            "gr": "0.187l"
          },
          {
            "name": "Tikveš, Aleksandria rose",
            "price": 300,
            "gr": "0.187l"
          },
          {
            "name": "Tikveš, T'ga za jug",
            "price": 300,
            "gr": "0.187l"
          },
          {
            "name": "Plantaže 13. Jul, Pro Corde",
            "price": 350,
            "gr": "0.187l"
          }
        ]
      },
      {
        "title": "Vina kuće Kovačević vinarije",
        "title_en": "House wines — Kovačević Winery",
        "title_bg": "Вина на къщата — винарна Ковачевич",
        "title_ro": "Vinurile casei — Crama Kovačević",
        "items": [
          {
            "name": "Orfelin belo",
            "price": 250,
            "gr": "0.2l"
          },
          {
            "name": "Orfelin rose",
            "price": 250,
            "gr": "0.2l"
          },
          {
            "name": "Orfelin crveno",
            "price": 250,
            "gr": "0.2l"
          }
        ]
      }
    ]
  }
};
