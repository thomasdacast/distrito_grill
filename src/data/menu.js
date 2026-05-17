export const categories = [
  { id: 'combos', name: 'Combos Especiales', icon: 'Flame' },
  { id: 'hamburguesas', name: 'Hamburguesas', icon: 'Burger' },
  { id: 'carnes', name: 'Carnes a la Parrilla', icon: 'Flame' },
  { id: 'perros', name: 'Perros Calientes', icon: 'HotDog' },
  { id: 'alitas', name: 'Alitas', icon: 'Wings' },
  { id: 'acompanamientos', name: 'Acompañamientos', icon: 'Fries' },
  { id: 'bebidas', name: 'Bebidas', icon: 'Drink' }
];

export const products = [
  // COMBOS
  {
    id: 'cb1', categoryId: 'combos', name: 'Combo 1 - El Clásico',
    description: 'La Clásica + papas Distrito + gaseosa.',
    price: 24900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb2', categoryId: 'combos', name: 'Combo 2 - El Distrito Completo',
    description: 'La Distrito (doble carne y bacon) + papas cargadas + limonada de panela.',
    price: 34900, badge: 'Fuerte',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb3', categoryId: 'combos', name: 'Combo 3 - Parrillero',
    description: 'Churrasco Distrito 250g + yuca frita + mazorca asada + jugo natural.',
    price: 52900, badge: 'Premium',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb4', categoryId: 'combos', name: 'Combo 4 - Alitas & Smash',
    description: 'Smash Crispy + alitas x6 a elección + papas Distrito + gaseosa.',
    price: 38900, badge: 'Recomendado',
    image: 'https://images.unsplash.com/photo-1610440042657-612c34d95e9f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb5', categoryId: 'combos', name: 'Combo 5 - El Bogotano',
    description: 'Perro Distrito + papas Distrito + agua de panela.',
    price: 18900, badge: 'Clásico',
    image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb6', categoryId: 'combos', name: 'Combo 6 - Fuego Total',
    description: 'El Padrino (triple carne) + costillas BBQ x2 + papas cargadas + malteada artesanal.',
    price: 58900, badge: 'Extremo',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb7', categoryId: 'combos', name: 'Combo 7 - Chicken Lovers',
    description: 'Pollo Brasa + alitas miel-mostaza x6 + ensalada verde + jugo natural.',
    price: 32900, badge: 'Ligero',
    image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb8', categoryId: 'combos', name: 'Combo 8 - Para Dos',
    description: '2 hamburguesas a elección + papas Distrito x2 + 2 limonadas de panela + salsas especiales.',
    price: 64900, badge: 'Parejas',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb9', categoryId: 'combos', name: 'Combo 9 - El Ejecutivo',
    description: 'Pechuga al carbón + ensalada verde + yuca frita + café de origen.',
    price: 29900, badge: 'Almuerzo',
    image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cb10', categoryId: 'combos', name: 'Combo 10 - El Carnívoro',
    description: 'Punta de anca + costillas BBQ + alitas x6 BBQ + papas cargadas + malteada artesanal.',
    price: 72900, badge: 'Fuerte',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },

  // HAMBURGUESAS
  {
    id: 'h1', categoryId: 'hamburguesas', name: 'La Clásica',
    description: 'Carne angus 150g, queso cheddar, lechuga, tomate, cebolla caramelizada y salsa de la casa.',
    price: 18900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h2', categoryId: 'hamburguesas', name: 'La Distrito',
    description: 'Doble carne angus, doble queso, bacon ahumado, pepinillos y salsa BBQ de brasa.',
    price: 26900, badge: 'Fuerte',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h3', categoryId: 'hamburguesas', name: 'Smash Crispy',
    description: 'Carne smash aplastada, queso americano derretido, jalapeños, cebolla crocante y mayo ahumada.',
    price: 22900, badge: 'Nueva',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h4', categoryId: 'hamburguesas', name: 'Veggie Grill',
    description: 'Medallón de garbanzo y espinaca, queso mozzarella, aguacate, tomate y alioli de limón.',
    price: 19900, badge: 'Nueva',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h5', categoryId: 'hamburguesas', name: 'El Padrino',
    description: 'Triple carne, queso azul, cebolla morada, rúgula y reducción de vino tinto. Solo para valientes.',
    price: 34900, badge: 'Fuerte',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'h6', categoryId: 'hamburguesas', name: 'Pollo Brasa',
    description: 'Pechuga de pollo a la parrilla, queso suizo, aguacate, tomate y salsa de mostaza y miel.',
    price: 20900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
  },

  // CARNES
  {
    id: 'c1', categoryId: 'carnes', name: 'Churrasco Distrito',
    description: 'Churrasco de res 250g a la brasa, con chimichurri de la casa, papas rústicas y ensalada.',
    price: 38900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c2', categoryId: 'carnes', name: 'Punta de anca',
    description: 'Punta de anca 220g marinada en hierbas, a punto de cocción preferido, con yuca frita y ají.',
    price: 42900, badge: 'Fuerte',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c3', categoryId: 'carnes', name: 'Pechuga al carbón',
    description: 'Pechuga entera marinada en limón y ajo, a la brasa de carbón, con arroz y ensalada.',
    price: 28900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800' // FIXED
  },
  {
    id: 'c4', categoryId: 'carnes', name: 'Costillas BBQ',
    description: 'Costillas de cerdo 300g bañadas en salsa BBQ de brasa casera, ahumadas por 4 horas.',
    price: 44900, badge: 'Nueva',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },

  // PERROS CALIENTES
  {
    id: 'p1', categoryId: 'perros', name: 'Perro Clásico',
    description: 'Salchicha de res a la parrilla, pan suave, mostaza, mayo, kétchup y papas migajas.',
    price: 12900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2', categoryId: 'perros', name: 'Perro Distrito',
    description: 'Salchicha triple grande, queso cheddar derretido, bacon, cebolla caramelizada y salsa especial.',
    price: 18900, badge: 'Fuerte',
    image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3', categoryId: 'perros', name: 'Perro Hawaiano',
    description: 'Salchicha ahumada, piña asada, queso mozzarella, salsa agridulce y cebolla morada.',
    price: 16900, badge: 'Nueva',
    image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=800'
  },

  // ALITAS
  {
    id: 'a1', categoryId: 'alitas', name: 'Alitas BBQ (x6)',
    description: 'Alitas de pollo a la brasa bañadas en salsa BBQ ahumada de la casa. Con aderezo ranch.',
    price: 22900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'a2', categoryId: 'alitas', name: 'Alitas (x6) - Elige sabor',
    description: 'Alitas crujientes a la brasa. Elige tu sabor favorito.',
    price: 22900, badge: 'Picantes',
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&q=80&w=800',
    variants: ['BBQ Ahumado', 'Buffalo Picante', 'Miel-Mostaza', 'Teriyaki', 'Limón-Pimienta']
  },
  {
    id: 'a3', categoryId: 'alitas', name: 'Combo alitas x12',
    description: '12 alitas a elección de sabor: BBQ, buffalo o miel-mostaza. Incluye 2 aderezos y papas.',
    price: 38900, badge: 'Combo',
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&q=80&w=800',
    variants: ['BBQ Ahumado', 'Buffalo Picante', 'Miel-Mostaza', 'Mixto (mitad BBQ / mitad Buffalo)']
  },
  {
    id: 'a4', categoryId: 'alitas', name: 'Alitas miel-mostaza (x6)',
    description: 'Alitas glaseadas en miel de abeja y mostaza dijon, crujientes por fuera, jugosas por dentro.',
    price: 22900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=800'
  },

  // ACOMPAÑAMIENTOS
  {
    id: 'ac1', categoryId: 'acompanamientos', name: 'Papas Distrito',
    description: 'Papas rústicas con cáscara, aliñadas con sal de parrilla y romero. Irresistibles.',
    price: 8900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ac2', categoryId: 'acompanamientos', name: 'Papas cargadas',
    description: 'Papas rústicas con queso cheddar derretido, bacon, crema agria y cebollín.',
    price: 13900, badge: 'Fuerte',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ac3', categoryId: 'acompanamientos', name: 'Ensalada verde',
    description: 'Mix de lechugas, tomate cherry, pepino, zanahoria y aderezo balsámico de la casa.',
    price: 9900, badge: 'Fresca',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ac4', categoryId: 'acompanamientos', name: 'Yuca frita',
    description: 'Yuca colombiana frita en aceite limpio, crujiente por fuera, suave por dentro, con ají tártaro.',
    price: 8900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ac5', categoryId: 'acompanamientos', name: 'Mazorca asada',
    description: 'Mazorca entera a la brasa con mantequilla de ajo, queso costeño rallado y limón.',
    price: 7900, badge: 'Nueva',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ac6', categoryId: 'acompanamientos', name: 'Salsas especiales',
    description: 'Elige 3 salsas: BBQ brasa, chimichurri, ají tártaro, mayo ahumada, ranch o sriracha.',
    price: 4900, badge: '',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },

  // BEBIDAS
  {
    id: 'b1', categoryId: 'bebidas', name: 'Limonada de panela',
    description: 'Limonada artesanal endulzada con panela. Elige cómo la quieres.',
    price: 7900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    variants: ['Natural (sin gas)', 'Con gas', 'Con menta extra', 'Extra dulce']
  },
  {
    id: 'b2', categoryId: 'bebidas', name: 'Malteada artesanal',
    description: 'Malteada espesa hecha con helado artesanal bogotano. Elige tu sabor.',
    price: 12900, badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=800',
    variants: ['Vainilla', 'Chocolate', 'Fresa', 'Oreo', 'Mango']
  },
  {
    id: 'b3', categoryId: 'bebidas', name: 'Agua de panela',
    description: 'Tradicional agua de panela con limón. El sabor de Colombia.',
    price: 4900, badge: '',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    variants: ['Fría con hielo', 'Caliente', 'Con limón y menta']
  },
  {
    id: 'b4', categoryId: 'bebidas', name: 'Jugo natural',
    description: 'Jugo del día en leche o agua. Sin azúcar añadida.',
    price: 8900, badge: 'Fresco',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=800',
    variants: ['Maracuyá en agua', 'Mora en leche', 'Lulo en agua', 'Mango en leche', 'Guanábana en agua', 'Mora en agua', 'Maracuyá en leche']
  },
  {
    id: 'b5', categoryId: 'bebidas', name: 'Gaseosa',
    description: 'Bebida fría en vaso con hielo. Elige tu preferida.',
    price: 4900, badge: '',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    variants: ['Coca-Cola', 'Coca-Cola Zero', 'Sprite', 'Manzana Postobón', 'Colombiana', 'Agua mineral sin gas', 'Agua mineral con gas']
  },
  {
    id: 'b6', categoryId: 'bebidas', name: 'Café de origen',
    description: 'Café colombiano de origen. Granos del Huila. Elige tu preparación.',
    price: 5900, badge: 'Nueva',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800',
    variants: ['Tinto solo', 'Tinto con azúcar', 'Con leche (café latte)', 'Capuchino', 'Americano', 'Frío (cold brew)']
  }
];
