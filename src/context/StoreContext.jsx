
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback
} from 'react';

/* ---------- HELPERS ---------- */

const read = (key, defaultValue) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? defaultValue;
  } catch {
    return defaultValue;
  }
};

export const money = n =>
  '₹' + Number(n).toLocaleString('en-IN');

export const ADMIN = {
  email: 'admin@footwear.com',
  pass: 'admin123'
};

/* ---------- PRODUCT IMAGES ---------- */

const productPhotos = {
  // SPORTS
  1: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',

  4: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',
  8: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800',
  13: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=800',
  16: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800',

  // CASUAL
  2: 'https://assets.myntassets.com/assets/images/2025/JUNE/11/QF2ushxo_2816a7fa58294929ab1a5874f54bf0c4.jpg',
  7: 'https://img.tatacliq.com/images/i18/1348Wx2000H/MP000000022848373_1348Wx2000H_202407091408301.jpeg',
  12: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
  14: 'https://cdn.shopify.com/s/files/1/0715/7180/0301/files/shoe1.jpg?v=1746613253',
  17: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800',

  // FORMAL
  3: 'https://www.oliversweeney.com/cdn/shop/products/FOZALEBLK_foz-black-1_2400x.progressive.jpg?v=1620129088',
  6: 'https://assets.myntassets.com/h_200%2Cw_200%2Cc_fill%2Cg_auto/h_1440%2Cq_75%2Cw_1080/v1/assets/images/34985925/2025/6/26/b988c1c0-4a58-4abd-a49a-353dd3e7e09e1750924260609-LOUIS-STITCH-Men-Leather-Lace-Up-Formal-Oxfords-471750924259-1.jpg',
  15: 'https://www.modestoshoes.com.au/cdn/shop/files/DSC_7740.jpg?v=1748340321&width=1946',
  18: 'https://thursdayboots.com/cdn/shop/files/1024x1024-Men-Chairman-Cinnamon-051323-3.4_1024x1024.jpg?v=1685970935',

  // SANDALS
  5: 'https://www.actionlifestyle.com/cdn/shop/files/A3300_44_02_8162f343-e2bc-4c37-bd42-bd003312cfd0.jpg?v=1715933249',
11: 'https://matr.in/cdn/shop/files/FF3BL1.jpg?v=1758696487&width=900',
19: 'https://www.actionlifestyle.com/cdn/shop/files/A3300_44_02_8162f343-e2bc-4c37-bd42-bd003312cfd0.jpg?v=1715933249',

};

/* ---------- PRODUCT IMAGE FUNCTION ---------- */

export const productImg = p => {
  const gender = (p.gender || 'Men').toLowerCase();
  const category = (p.category || '').toLowerCase();
  const color = /^#[0-9a-fA-F]{6}$/.test(p.color || '') ? p.color : '#a78bfa';
  const esc = value => String(value || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));

  // Use the product image when available, otherwise use a category illustration.
  if (p.image) return p.image;
  if (productPhotos[p.id]) return productPhotos[p.id];

  const shoe = category === 'formal'
    ? `<path d="M72 180 C105 178 132 163 157 137 L185 148 C199 168 232 174 286 178 C319 181 340 194 340 211 L340 224 L70 224 C55 211 56 190 72 180Z" fill="#171923"/><path d="M83 225 Q198 239 340 224 L340 238 Q205 253 76 239Z" fill="#d5c5a5"/>`
    : category === 'sandals'
    ? `<path d="M168 72 C211 67 254 93 266 139 L283 209 Q286 230 264 235 L129 235 Q108 231 116 208 L132 125 Q139 81 168 72Z" fill="#292d38"/><path d="M143 116 Q194 143 251 113 L260 135 Q203 169 135 138Z" fill="${color}"/>`
    : `<path d="M66 180 Q111 177 151 137 L188 147 Q208 174 278 180 Q327 184 340 207 L339 225 L72 225 Q53 208 66 180Z" fill="${color}"/><path d="M150 145 L184 154 L204 181 L153 180 L127 163Z" fill="#fff"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" rx="24" fill="#e9eef7"/><ellipse cx="205" cy="244" rx="132" ry="13" fill="#18212b" opacity=".16"/>${shoe}<text x="22" y="38" font-family="Arial" font-size="14" font-weight="700" fill="#34434a">${esc(p.category || 'FOOTWEAR').toUpperCase()}</text><text x="22" y="272" font-family="Arial" font-size="12" fill="#58666b">${esc(p.brand || 'STEPSTYLE').toUpperCase()}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
};

/* ---------- PRODUCT CREATION ---------- */

const mk = (
  id,
  name,
  brand,
  category,
  price,
  color,
  stock,
  desc
) => ({
  id,
  name,
  brand,
  category,
  price,
  color,
  stock,
  desc,
  image: '',
  sizes: [6, 7, 8, 9, 10, 11]
});

/* ---------- 20 PRODUCTS ---------- */

const SEED = [
  // SPORTS
  mk(1, 'AirRun Pro', 'Stride', 'Sports', 3499, '#ef4444', 25,
    'Lightweight running shoe with breathable mesh and cushioned sole.'),

  mk(4, 'Trail Blazer', 'Summit', 'Sports', 3899, '#16a34a', 18,
    'Rugged outsole built for trails and wet surfaces.'),

  mk(8, 'Sprint Elite', 'Summit', 'Sports', 4599, '#06b6d4', 10,
    'Racing-grade shoe with responsive foam.'),

  mk(13, 'Velocity Runner', 'Stride', 'Sports', 3699, '#7c3aed', 20,
    'Breathable performance running shoe with responsive cushioning.'),

  mk(16, 'Pro Runner X', 'Stride', 'Sports', 3999, '#ef4444', 20,
    'Performance running shoes with comfortable cushioning.'),

  // CASUAL
  mk(2, 'Urban Walker', 'Stride', 'Casual', 2299, '#3b82f6', 30,
    'Everyday sneaker with soft insole and flexible grip.'),

  mk(7, 'Street Hi-Top', 'Urban Co', 'Casual', 2799, '#8b5cf6', 22,
    'High-top canvas sneaker with bold street style.'),

  mk(12, 'Canvas Low', 'Urban Co', 'Casual', 1899, '#e5e7eb', 3,
    'Minimal low-top canvas shoe, goes with everything.'),

  mk(14, 'Everyday Classic', 'Urban Co', 'Casual', 2099, '#0f766e', 24,
    'Comfortable everyday sneaker with a clean minimalist design.'),

  mk(17, 'Street Casual', 'Urban Co', 'Casual', 2499, '#8b5cf6', 25,
    'Stylish casual shoes for everyday wear.'),

  // FORMAL
  mk(3, 'Classic Oxford', 'Heritage', 'Formal', 4199, '#92400e', 12,
    'Genuine leather formal shoe for office and events.'),

  mk(6, 'Loafer Deluxe', 'Heritage', 'Formal', 3299, '#111827', 15,
    'Slip-on loafers with cushioned footbed.'),

  mk(15, 'Executive Derby', 'Heritage', 'Formal', 4499, '#78350f', 10,
    'Polished formal derby shoe designed for office and special occasions.'),

  mk(18, 'Premium Leather Oxford', 'Heritage', 'Formal', 4999, '#78350f', 12,
    'Classic leather Oxford shoes for office and formal occasions.'),

  // SANDALS
  mk(5, 'Breeze Slides', 'Coast', 'Sandals', 799, '#f59e0b', 60,
    'Quick-dry slides, perfect for home and beach.'),

  mk(11, 'Sandal Sport', 'Coast', 'Sandals', 1199, '#a16207', 28,
    'Adjustable straps with arch support.'),

  mk(19, 'Comfort Beach Slides', 'Coast', 'Sandals', 999, '#f59e0b', 30,
    'Lightweight and comfortable slides for daily use.'),


  // Additional premium men's products
  ...[
  {
    "id": 101,
    "name": "Aero Motion",
    "brand": "StrideLab",
    "category": "Sports",
    "gender": "Men",
    "price": 3499,
    "discount": 20,
    "stock": 31,
    "desc": "Aero Motion footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 102,
    "name": "Velocity Max",
    "brand": "StrideLab",
    "category": "Sports",
    "gender": "Men",
    "price": 4299,
    "discount": 15,
    "stock": 32,
    "desc": "Velocity Max footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 103,
    "name": "Trail Force",
    "brand": "StrideLab",
    "category": "Sports",
    "gender": "Men",
    "price": 3899,
    "discount": 10,
    "stock": 33,
    "desc": "Trail Force footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 104,
    "name": "Urban Knit",
    "brand": "StrideLab",
    "category": "Casual",
    "gender": "Men",
    "price": 2299,
    "discount": 15,
    "stock": 34,
    "desc": "Urban Knit footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 105,
    "name": "Canvas Street",
    "brand": "StrideLab",
    "category": "Casual",
    "gender": "Men",
    "price": 1899,
    "discount": 0,
    "stock": 35,
    "desc": "Canvas Street footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 106,
    "name": "Retro Court",
    "brand": "StrideLab",
    "category": "Casual",
    "gender": "Men",
    "price": 2799,
    "discount": 20,
    "stock": 36,
    "desc": "Retro Court footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 107,
    "name": "Oxford Classic",
    "brand": "StrideLab",
    "category": "Formal",
    "gender": "Men",
    "price": 4199,
    "discount": 15,
    "stock": 37,
    "desc": "Oxford Classic footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 108,
    "name": "Derby Prime",
    "brand": "StrideLab",
    "category": "Formal",
    "gender": "Men",
    "price": 4599,
    "discount": 10,
    "stock": 38,
    "desc": "Derby Prime footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 109,
    "name": "Office Flex",
    "brand": "StrideLab",
    "category": "Formal",
    "gender": "Men",
    "price": 3299,
    "discount": 0,
    "stock": 39,
    "desc": "Office Flex footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 110,
    "name": "Coast Slide",
    "brand": "StrideLab",
    "category": "Sandals",
    "gender": "Men",
    "price": 899,
    "discount": 10,
    "stock": 18,
    "desc": "Coast Slide footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 111,
    "name": "Active Trek Sandal",
    "brand": "StrideLab",
    "category": "Sandals",
    "gender": "Men",
    "price": 1399,
    "discount": 15,
    "stock": 19,
    "desc": "Active Trek Sandal footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
  "id": 112,
  "name": "Everyday Comfort",
  "brand": "StrideLab",
  "category": "Sandals",
  "gender": "Men",
  "price": 1099,
  "discount": 0,
  "stock": 20,
  "desc": "Men's comfortable everyday slide sandals.",
  "image": "https://modagoods.com/cdn/shop/files/53-yh-063233-GRN-PAIR_7.png?v=1748552986&width=1946",
  "sizes": [6, 7, 8, 9, 10],
  "colors": [
    {"name": "Black", "hex": "#222222"},
    {"name": "Navy", "hex": "#243B70"},
    {"name": "Olive", "hex": "#68734B"}
  ]
},
  {
    "id": 113,
    "name": "Penny Loafer",
    "brand": "StrideLab",
    "category": "Loafers",
    "gender": "Men",
    "price": 2999,
    "discount": 20,
    "stock": 21,
    "desc": "Penny Loafer footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 114,
    "name": "Suede Loafer",
    "brand": "StrideLab",
    "category": "Loafers",
    "gender": "Men",
    "price": 3599,
    "discount": 10,
    "stock": 22,
    "desc": "Suede Loafer footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 115,
    "name": "Smart Slip-on",
    "brand": "StrideLab",
    "category": "Loafers",
    "gender": "Men",
    "price": 2499,
    "discount": 0,
    "stock": 23,
    "desc": "Smart Slip-on footwear designed for men with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "Black",
        "hex": "#222222"
      },
      {
        "name": "White",
        "hex": "#F4F4F4"
      },
      {
        "name": "Navy",
        "hex": "#243B70"
      },
      {
        "name": "Olive",
        "hex": "#68734B"
      },
      {
        "name": "Tan",
        "hex": "#B98756"
      }
    ]
  },
  {
    "id": 116,
    "name": "Bloom Runner",
    "brand": "LunaStep",
    "category": "Sports",
    "gender": "Women",
    "price": 3199,
    "discount": 20,
    "stock": 24,
    "desc": "Bloom Runner footwear designed for women with comfortable fit and everyday style.",
    "image": "https://nobullproject.com/cdn/shop/files/nobull-footwear-women-s-journey-2-1248234970_600x.png?v=1783539020",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 117,
    "name": "Sprint Glow",
    "brand": "LunaStep",
    "category": "Sports",
    "gender": "Women",
    "price": 3699,
    "discount": 15,
    "stock": 25,
    "desc": "Sprint Glow footwear designed for women with comfortable fit and everyday style.",
    "image": "https://images.prodirectsport.com/ProductImages/Gallery_2/234652_Gallery_2_0980208.jpg",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 118,
    "name": "Flex Active",
    "brand": "LunaStep",
    "category": "Sports",
    "gender": "Women",
    "price": 2899,
    "discount": 10,
    "stock": 26,
    "desc": "Flex Active footwear designed for women with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 119,
    "name": "Daily Chic",
    "brand": "LunaStep",
    "category": "Casual",
    "gender": "Women",
    "price": 2199,
    "discount": 15,
    "stock": 27,
    "desc": "Daily Chic footwear designed for women with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 120,
    "name": "Canvas Muse",
    "brand": "LunaStep",
    "category": "Casual",
    "gender": "Women",
    "price": 1999,
    "discount": 0,
    "stock": 28,
    "desc": "Canvas Muse footwear designed for women with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 121,
    "name": "Retro Daisy",
    "brand": "LunaStep",
    "category": "Casual",
    "gender": "Women",
    "price": 2699,
    "discount": 20,
    "stock": 29,
    "desc": "Retro Daisy footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.okajima.co.jp/uploads/okajima/images/2025091200005.png",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 122,
    "name": "Elegant Court",
    "brand": "LunaStep",
    "category": "Formal",
    "gender": "Women",
    "price": 3499,
    "discount": 10,
    "stock": 30,
    "desc": "Elegant Court footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.mistore.jp/on/demandware.static/-/Sites-seamless-Library/ja_JP/dw784741e6/content/feature/women_f1/womenshose2021_ss_formal_w/images/main_sp_202601.jpg",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 123,
    "name": "Office Grace",
    "brand": "LunaStep",
    "category": "Formal",
    "gender": "Women",
    "price": 3899,
    "discount": 15,
    "stock": 31,
    "desc": "Office Grace footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.okajima.co.jp/uploads/okajima/images/2025091200005.png",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 124,
    "name": "Classic Point",
    "brand": "LunaStep",
    "category": "Formal",
    "gender": "Women",
    "price": 3299,
    "discount": 0,
    "stock": 32,
    "desc": "Classic Point footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.mistore.jp/on/demandware.static/-/Sites-seamless-Library/ja_JP/dw784741e6/content/feature/women_f1/womenshose2021_ss_formal_w/images/main_sp_202601.jpg",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 125,
    "name": "Summer Strap",
    "brand": "LunaStep",
    "category": "Sandals",
    "gender": "Women",
    "price": 1299,
    "discount": 20,
    "stock": 33,
    "desc": "Summer Strap footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.37numara.com/image/cache/catalog/products_2025/IMG_5945-1000x1000.jpg",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 126,
    "name": "Comfort Slide",
    "brand": "LunaStep",
    "category": "Sandals",
    "gender": "Women",
    "price": 999,
    "discount": 10,
    "stock": 34,
    "desc": "Comfort Slide footwear designed for women with comfortable fit and everyday style.",
    "image": "https://frankie4.com/cdn/shop/files/Patterson_Black_still.jpg?v=1775800125&width=900",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 127,
    "name": "Breeze Walk",
    "brand": "LunaStep",
    "category": "Sandals",
    "gender": "Women",
    "price": 1199,
    "discount": 0,
    "stock": 35,
    "desc": "Breeze Walk footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.oceedee.com/cdn/shop/files/22_f81947d7-e0ad-40f5-b67e-2d1705979909_2048x2048.png?v=1765789672",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 128,
    "name": "Luna Heels",
    "brand": "LunaStep",
    "category": "Heels",
    "gender": "Women",
    "price": 2799,
    "discount": 15,
    "stock": 36,
    "desc": "Luna Heels footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.okajima.co.jp/uploads/okajima/images/2025091200005.png",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 129,
    "name": "Party Shine",
    "brand": "LunaStep",
    "category": "Heels",
    "gender": "Women",
    "price": 3299,
    "discount": 20,
    "stock": 37,
    "desc": "Party Shine footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.okajima.co.jp/uploads/okajima/images/2025091200005.png",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 130,
    "name": "Soft Ballet",
    "brand": "LunaStep",
    "category": "Flats",
    "gender": "Women",
    "price": 1599,
    "discount": 10,
    "stock": 38,
    "desc": "Soft Ballet footwear designed for women with comfortable fit and everyday style.",
    "image": "https://www.37numara.com/image/cache/catalog/products_2025/IMG_5945-1000x1000.jpg",
    "sizes": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F6F4F0"
      },
      {
        "name": "Pink",
        "hex": "#E99BB6"
      },
      {
        "name": "Beige",
        "hex": "#D9C4A3"
      },
      {
        "name": "Lavender",
        "hex": "#B9A1D8"
      },
      {
        "name": "Black",
        "hex": "#252525"
      }
    ]
  },
  {
    "id": 131,
    "name": "Mini Sprint",
    "brand": "LittleSteps",
    "category": "Sports",
    "gender": "Kids",
    "price": 1599,
    "discount": 15,
    "stock": 39,
    "desc": "Mini Sprint footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://yavuzalemdar.sirv.com/services/Ecommerce_Photography/snap360photography_Footwear_Ecommerce_Photography_1200x1200.jpg",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 132,
    "name": "Play Dash",
    "brand": "LittleSteps",
    "category": "Sports",
    "gender": "Kids",
    "price": 1799,
    "discount": 20,
    "stock": 18,
    "desc": "Play Dash footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://alnasser.net/cdn/shop/collections/Level2_Footwear---Girls_2000x2000_d676334f-5149-4673-b970-41fda2953e07.png?crop=center&height=1200&v=1770747645&width=1200",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 133,
    "name": "Junior Runner",
    "brand": "LittleSteps",
    "category": "Sports",
    "gender": "Kids",
    "price": 1499,
    "discount": 0,
    "stock": 19,
    "desc": "Junior Runner footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 134,
    "name": "Tiny Trend",
    "brand": "LittleSteps",
    "category": "Casual",
    "gender": "Kids",
    "price": 1299,
    "discount": 10,
    "stock": 20,
    "desc": "Tiny Trend footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://alnasser.net/cdn/shop/collections/Level2_Footwear---Girls_2000x2000_d676334f-5149-4673-b970-41fda2953e07.png?crop=center&height=1200&v=1770747645&width=1200",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 135,
    "name": "Color Pop",
    "brand": "LittleSteps",
    "category": "Casual",
    "gender": "Kids",
    "price": 1399,
    "discount": 15,
    "stock": 21,
    "desc": "Color Pop footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://www.vishalmegamart.com/on/demandware.static/-/Sites-vmm-apparel-master-catalog/default/dwe347ec94/images/large/1251049873007.jpg",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 136,
    "name": "Everyday Buddy",
    "brand": "LittleSteps",
    "category": "Casual",
    "gender": "Kids",
    "price": 1199,
    "discount": 0,
    "stock": 22,
    "desc": "Everyday Buddy footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 137,
    "name": "School Smart",
    "brand": "LittleSteps",
    "category": "Formal",
    "gender": "Kids",
    "price": 1499,
    "discount": 10,
    "stock": 23,
    "desc": "School Smart footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://www.woollykids.com/cdn/shop/files/schoolshoes24autumn19.jpg?v=1724659363&width=1600",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 138,
    "name": "Little Oxford",
    "brand": "LittleSteps",
    "category": "Formal",
    "gender": "Kids",
    "price": 1699,
    "discount": 15,
    "stock": 24,
    "desc": "Little Oxford footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://schooluniforms4less.com/cdn/shop/products/Hcac54c92395047bc9d55162f81f7a8f9V_28ad5a40-e126-44d9-8cc1-27b45b09de9e.jpg?v=1659214804",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 139,
    "name": "Junior Shine",
    "brand": "LittleSteps",
    "category": "Formal",
    "gender": "Kids",
    "price": 1599,
    "discount": 0,
    "stock": 25,
    "desc": "Junior Shine footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://www.woollykids.com/cdn/shop/files/schoolshoes24autumn19.jpg?v=1724659363&width=1600",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 140,
    "name": "Happy Feet Sandal",
    "brand": "LittleSteps",
    "category": "Sandals",
    "gender": "Kids",
    "price": 899,
    "discount": 20,
    "stock": 26,
    "desc": "Happy Feet Sandal footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://www.vishalmegamart.com/on/demandware.static/-/Sites-vmm-apparel-master-catalog/default/dwe347ec94/images/large/1251049873007.jpg",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 141,
    "name": "Sunny Strap",
    "brand": "LittleSteps",
    "category": "Sandals",
    "gender": "Kids",
    "price": 799,
    "discount": 10,
    "stock": 27,
    "desc": "Sunny Strap footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://down-vn.img.susercontent.com/file/cc7a894eba0083acb27de083eb036cbf",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 142,
    "name": "Playtime Slide",
    "brand": "LittleSteps",
    "category": "Sandals",
    "gender": "Kids",
    "price": 699,
    "discount": 0,
    "stock": 28,
    "desc": "Playtime Slide footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://www.moonstar.co.jp/moonstartimes/parts/MFS018C.jpg",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 143,
    "name": "School Velcro",
    "brand": "LittleSteps",
    "category": "School Shoes",
    "gender": "Kids",
    "price": 1399,
    "discount": 15,
    "stock": 29,
    "desc": "School Velcro footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://www.woollykids.com/cdn/shop/files/schoolshoes24autumn19.jpg?v=1724659363&width=1600",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 144,
    "name": "Party Star",
    "brand": "LittleSteps",
    "category": "Party Wear",
    "gender": "Kids",
    "price": 1899,
    "discount": 20,
    "stock": 30,
    "desc": "Party Star footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://schooluniforms4less.com/cdn/shop/products/Hcac54c92395047bc9d55162f81f7a8f9V_28ad5a40-e126-44d9-8cc1-27b45b09de9e.jpg?v=1659214804",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  },
  {
    "id": 145,
    "name": "Tiny Sparkle",
    "brand": "LittleSteps",
    "category": "Party Wear",
    "gender": "Kids",
    "price": 1799,
    "discount": 10,
    "stock": 31,
    "desc": "Tiny Sparkle footwear designed for kids with comfortable fit and everyday style.",
    "image": "https://alnasser.net/cdn/shop/collections/Level2_Footwear---Girls_2000x2000_d676334f-5149-4673-b970-41fda2953e07.png?crop=center&height=1200&v=1770747645&width=1200",
    "sizes": [
      1,
      2,
      3,
      4,
      5
    ],
    "colors": [
      {
        "name": "Blue",
        "hex": "#3975D7"
      },
      {
        "name": "Red",
        "hex": "#D94B4B"
      },
      {
        "name": "Yellow",
        "hex": "#F4C542"
      },
      {
        "name": "Mint",
        "hex": "#76C9B4"
      },
      {
        "name": "Pink",
        "hex": "#E78DAE"
      }
    ]
  }
]
];


// Men's footwear only in this project version.
for (let i = SEED.length - 1; i >= 0; i--) {
  if (['Women', 'Kids'].includes(SEED[i].gender) || SEED[i].category === 'Kids') SEED.splice(i, 1);
}

SEED.forEach((p, index) => {
  if (!p.gender) {
    p.gender = 'Men';
  }
  if (!p.colors) {
    p.colors = p.gender === 'Kids'
      ? [{name:'Blue',hex:'#3975D7'},{name:'Red',hex:'#D94B4B'},{name:'Yellow',hex:'#F4C542'}]
      : [{name:'Black',hex:'#222222'},{name:'White',hex:'#F4F4F4'},{name:'Navy',hex:'#243B70'}];
  }
  if (p.discount == null) p.discount = [0,10,15,20][index % 4];
});

/* ---------- STORE CONTEXT ---------- */

const Ctx = createContext(null);

export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {

  /* ---------- STATES ---------- */

  const [products, setProducts] = useState(() => {
    const saved = read('fw_products', SEED);

    const missingSeedProducts = SEED.filter(
      seed => !saved.some(product => product.id === seed.id)
    );

    const seedGenderById = new Map(SEED.map(product => [product.id, product.gender]));
    const normalizedSaved = saved.filter(product => !['Women', 'Kids'].includes(product.gender) && product.category !== 'Kids').map(product => ({
      ...product,
      gender: seedGenderById.get(product.id) || 'Men'
    }));

    return [...missingSeedProducts, ...normalizedSaved];
  });

  const [orders, setOrders] = useState(() =>
    read('fw_orders', [])
  );

  const [users, setUsers] = useState(() =>
    read('fw_users', [])
  );

  const [cart, setCart] = useState(() =>
    read('fw_cart', [])
  );

  const [wishlist, setWishlist] = useState(() =>
    read('fw_wishlist', [])
  );

  const [session, setSession] = useState(() =>
    read('fw_session', null)
  );

  const [toasts, setToasts] = useState([]);

  /* ---------- LOCAL STORAGE ---------- */

  useEffect(() => {
    localStorage.setItem('fw_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fw_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('fw_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('fw_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fw_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (session) {
      localStorage.setItem('fw_session', JSON.stringify(session));
    } else {
      localStorage.removeItem('fw_session');
    }
  }, [session]);

  /* ---------- TOAST ---------- */

  const toast = useCallback((msg, type = 'dark') => {
    const id = Date.now() + Math.random();

    setToasts(t => [...t, { id, msg, type }]);

    setTimeout(() => {
      setToasts(t => t.filter(x => x.id !== id));
    }, 2600);
  }, []);

  /* ---------- USER DETAILS ---------- */

  const customer =
    session?.role === 'customer' ? session : null;

  const isAdmin = session?.role === 'admin';

  const cartCount = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  /* ---------- CART ---------- */

  const addToCart = (id, size, qty = 1, color = '') => {
    const p = products.find(x => x.id === id);

    if (!p) return false;

    if (!size) {
      toast('Please select a size', 'warning');
      return false;
    }

    const line = cart.find(
      i => i.id === id && i.size === size && (i.color || '') === color
    );

    if ((line?.qty || 0) + qty > p.stock) {
      toast(`Only ${p.stock} in stock`, 'danger');
      return false;
    }

    setCart(
      line
        ? cart.map(i =>
            i === line
              ? { ...i, qty: i.qty + qty }
              : i
          )
        : [...cart, { id, size, qty }]
    );

    toast(
      `${p.name} (${color || 'Default'} · UK ${size}) added to cart`,
      'success'
    );

    return true;
  };

  const setQty = (idx, qty) => {
    const line = cart[idx];

    if (!line) return;

    const p = products.find(x => x.id === line.id);

    if (qty < 1) {
      return setCart(cart.filter((_, i) => i !== idx));
    }

    if (!p || qty > p.stock) {
      return toast(`Only ${p?.stock ?? 0} in stock`, 'danger');
    }

    setCart(
      cart.map((x, i) =>
        i === idx ? { ...x, qty } : x
      )
    );
  };

  const removeLine = idx => {
    setCart(cart.filter((_, i) => i !== idx));
  };

  /* ---------- WISHLIST ---------- */
  const toggleWishlist = id => {
    const exists = wishlist.includes(id);
    setWishlist(current => exists ? current.filter(productId => productId !== id) : [...current, id]);
    const product = products.find(p => p.id === id);
    toast(exists ? `${product?.name || 'Product'} removed from wishlist` : `${product?.name || 'Product'} added to wishlist`, exists ? 'dark' : 'success');
  };
  const isWishlisted = id => wishlist.includes(id);

  /* ---------- AUTHENTICATION ---------- */

  const register = (name, email, pass) => {
    email = email.trim().toLowerCase();

    if (users.some(u => u.email === email)) {
      return 'This email is already registered.';
    }

    setUsers([
      ...users,
      {
        name: name.trim(),
        email,
        pass,
        joined: new Date().toISOString()
      }
    ]);

    setSession({
      role: 'customer',
      name: name.trim(),
      email
    });

    return null;
  };

  const login = (email, pass) => {
    email = email.trim().toLowerCase();

    const user = users.find(
      x => x.email === email && x.pass === pass
    );

    if (!user) {
      return 'Invalid email or password.';
    }

    setSession({
      role: 'customer',
      name: user.name,
      email: user.email
    });

    return null;
  };

  const adminLogin = (email, pass) => {
    if (
      email.trim().toLowerCase() === ADMIN.email &&
      pass === ADMIN.pass
    ) {
      setSession({
        role: 'admin',
        name: 'Admin',
        email: ADMIN.email
      });

      return null;
    }

    return 'Invalid admin credentials.';
  };

  const logout = () => {
    setSession(null);
  };

  /* ---------- ORDERS ---------- */

  const placeOrder = ({ address, payment }) => {
    const lines = cart
      .map(l => ({
        ...l,
        p: products.find(p => p.id === l.id)
      }))
      .filter(l => l.p);

    for (const l of lines) {
      if (l.p.stock < l.qty) {
        return {
          error: `"${l.p.name}" doesn't have enough stock`
        };
      }
    }

    const sub = lines.reduce(
      (total, l) => total + (l.p.price * (1 - (l.p.discount || 0) / 100)) * l.qty,
      0
    );

    const total = sub + (sub >= 1999 ? 0 : 99);

    const order = {
      id: 'FW' + Date.now().toString().slice(-8),
      email: customer.email,
      customer: customer.name,

      items: lines.map(l => ({
        id: l.id,
        name: l.p.name,
        price: l.p.price * (1 - (l.p.discount || 0) / 100),
        color: l.color || '',
        size: l.size,
        qty: l.qty
      })),

      total,
      status: 'Placed',
      date: new Date().toISOString(),
      payment,
      address
    };

    setProducts(
      products.map(p => {
        const matchingLines = lines.filter(
          x => x.id === p.id
        );

        if (!matchingLines.length) return p;

        const soldQty = matchingLines.reduce(
          (n, x) => n + x.qty,
          0
        );

        return {
          ...p,
          stock: p.stock - soldQty
        };
      })
    );

    setOrders([order, ...orders]);

    setCart([]);

    return { order };
  };

  const setOrderStatus = (
    id,
    status,
    cancelReason = ''
  ) => {
    const order = orders.find(x => x.id === id);

    if (
      !order ||
      order.status === 'Cancelled' ||
      (status === 'Cancelled' && order.status !== 'Placed')
    ) {
      return;
    }

    if (status === 'Cancelled') {
      setProducts(
        products.map(p => {
          const qty = order.items
            .filter(i => i.id === p.id)
            .reduce((sum, i) => sum + i.qty, 0);

          return qty
            ? { ...p, stock: p.stock + qty }
            : p;
        })
      );
    }

    setOrders(
      orders.map(x =>
        x.id === id
          ? {
              ...x,
              status,
              ...(status === 'Cancelled'
                ? {
                    cancelReason: cancelReason.trim(),
                    cancelledAt: new Date().toISOString()
                  }
                : {})
            }
          : x
      )
    );
  };

  /* ---------- ADMIN PRODUCT CRUD ---------- */

  const saveProduct = data => {
    if (data.id) {
      setProducts(
        products.map(p =>
          p.id === data.id
            ? { ...p, ...data }
            : p
        )
      );
    } else {
      const colors = [
        '#ef4444',
        '#3b82f6',
        '#16a34a',
        '#f59e0b',
        '#8b5cf6',
        '#06b6d4',
        '#ec4899'
      ];

      setProducts([
        ...products,
        {
          ...data,
          id: Math.max(
            0,
            ...products.map(p => p.id)
          ) + 1,
          color: colors[products.length % colors.length]
        }
      ]);
    }
  };

  const deleteProduct = id => {
    setProducts(
      products.filter(p => p.id !== id)
    );
  };

  /* ---------- CONTEXT VALUE ---------- */

  const value = {
    products,
    orders,
    users,
    cart,
    wishlist,
    wishlistCount: wishlist.length,
    session,
    customer,
    isAdmin,
    cartCount,
    toasts,

    toast,
    addToCart,
    setQty,
    removeLine,
    toggleWishlist,
    isWishlisted,

    register,
    login,
    adminLogin,
    logout,

    placeOrder,
    setOrderStatus,

    saveProduct,
    deleteProduct
  };

  return (
    <Ctx.Provider value={value}>
      {children}
    </Ctx.Provider>
  );
}
