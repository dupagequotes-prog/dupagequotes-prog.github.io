// Dome 61 menu – from avomenu.com screenshots (Nov 30). ROUGH. Edit freely.
// Items whose price was cut off in the screenshots are NOT here yet (see MISSING at bottom).
window.D61 = {
  name: 'Dome 61',
  discountPct: 0,    // no discount – real prices only (not used by the pages right now)
  cover: 1.50,       // table service charge per person
  cats: [
    { name: 'Fried', items: [
      { n: 'Tris Bruschette', d: 'artichoke cream, tomato, olive cream', o: [{ l: '', p: 6 }] },
      { n: 'French Fries', d: '', o: [{ l: '', p: 6 }] },
      { n: 'Olive Ascolane', d: 'Breaded olives stuffed with meat', o: [{ l: '', p: 6 }] },
      { n: 'Fiori di Zucca', d: 'courgette, mozzarella, anchovies', o: [{ l: '', p: 6 }] }
    ]},
    { name: 'Panini', items: [
      { n: 'Romolo', d: 'Porchetta, chili cream, caramelized onion', o: [{ l: '', p: 10 }] },
      { n: 'Numa Pompilio', d: 'Burrata, grilled vegetables, sun-dried tomatoes, basil', o: [{ l: '', p: 10 }] },
      { n: 'Tullo Ostilio', d: 'Salami, smoked provola, grilled eggplant', o: [{ l: '', p: 10 }] },
      { n: 'Anco Marzio', d: 'Prosciutto crudo, stracciatella, artichoke cream', o: [{ l: '', p: 11 }] },
      { n: 'Servio Tullio', d: 'Bresaola, rocket, Grana Padano flakes, lemon oil', o: [{ l: '', p: 11 }] }
    ]},
    { name: 'Pizza', items: [
      { n: 'Mortadella', d: 'Mortadella, pecorino cream, pistachio grains', o: [{ l: 'with pecorino cream & pistachio', p: 8 }, { l: 'with buffalo mozzarella', p: 10 }] },
      { n: 'Porchetta', d: '', o: [{ l: 'just porchetta', p: 8 }, { l: 'with smoked provola & caramelized onion', p: 10 }] }
    ]},
    { name: 'Beers', items: [
      { n: 'Guinness', d: 'Stout, 4.2%', o: [{ l: 'Small 28 cl', p: 5 }, { l: 'Medium 56 cl', p: 8 }] },
      { n: 'Leffe Rossa', d: 'Red abbey beer, 6.0%', o: [{ l: '30 cl', p: 6 }] },
      { n: 'Peroni Gran Riserva', d: 'Pure malt lager, 6.6%', o: [{ l: 'Medium 40 cl', p: 7.5 }] }
    ]},
    { name: 'Red Wines', items: [
      { n: 'Chianti Classico Gallo Nero DOCG', d: '', o: [{ l: 'Bottle', p: 30 }] },
      { n: "Montepulciano d'Abruzzo DOC Iava Bio", d: '13%', o: [{ l: 'Glass', p: 7 }, { l: 'Bottle', p: 30 }] },
      { n: "Nero d'Avola", d: '', o: [{ l: 'Bottle', p: 30 }] }
    ]}
  ]
};
// MISSING (price cut off or not in screenshots): Onion Rings, Fried Artichokes, Tarquino Prisco,
// Peroni small 20cl, Stella Artois, Cabernet Sauvignon glass/bottle, Nero d'Avola glass,
// Taglieri, Salads, Desserts & Fruit, White Wines, Cocktails, Beers (bottle), rest of Fried.
