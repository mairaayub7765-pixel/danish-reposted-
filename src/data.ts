import { Product, BankPlan } from './types';

export const BANK_PLANS: BankPlan[] = [
  {
    id: 'alfalah',
    name: 'Bank Alfalah',
    logo: 'BAFL',
    minAmount: 10000,
    maxAmount: 1000000,
    cardTypes: ['Visa', 'Mastercard'],
    tenures: [
      { months: 10, interestRate: 0, processingFee: 1100 },
      { months: 12, interestRate: 1.8, processingFee: 1500 }
    ]
  },
  {
    id: 'mcb',
    name: 'MCB Bank',
    logo: 'MCB',
    minAmount: 15000,
    maxAmount: 800000,
    cardTypes: ['Visa', 'Mastercard'],
    tenures: [
      { months: 10, interestRate: 0, processingFee: 1200 },
      { months: 12, interestRate: 1.9, processingFee: 1600 }
    ]
  },
  {
    id: 'silkbank',
    name: 'Silkbank',
    logo: 'SILK',
    minAmount: 10000,
    maxAmount: 1200000,
    cardTypes: ['Visa', 'Mastercard'],
    tenures: [
      { months: 10, interestRate: 0, processingFee: 1300 },
      { months: 12, interestRate: 1.5, processingFee: 1500 }
    ]
  },
  {
    id: 'ubl',
    name: 'UBL (United Bank)',
    logo: 'UBL',
    minAmount: 10000,
    maxAmount: 700000,
    cardTypes: ['Visa', 'Mastercard', 'UnionPay'],
    tenures: [
      { months: 10, interestRate: 0, processingFee: 950 },
      { months: 12, interestRate: 2.0, processingFee: 1400 }
    ]
  },
  {
    id: 'hbl',
    name: 'HBL (Habib Bank)',
    logo: 'HBL',
    minAmount: 20000,
    maxAmount: 1500000,
    cardTypes: ['Visa', 'Mastercard'],
    tenures: [
      { months: 10, interestRate: 0, processingFee: 1100 },
      { months: 12, interestRate: 2.1, processingFee: 1700 }
    ]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'iphone-15-pro-max',
    name: 'Apple iPhone 15 Pro Max',
    category: 'smartphones',
    brand: 'Apple',
    price: 408799,
    originalPrice: 419999,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1695048132808-052062fffc3a?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Airlink Official Warranty',
    stock: 12,
    isPopular: true,
    specs: {
      Display: '6.7 inches Super Retina XDR OLED',
      Processor: 'Apple A17 Pro (3 nm)',
      Camera: '48MP Main + 12MP Telephoto + 12MP Ultrawide',
      Battery: '4441 mAh with 25W fast charge',
      Storage: '256GB NVMe Storage'
    }
  },
  {
    id: 'iphone-15',
    name: 'Apple iPhone 15',
    category: 'smartphones',
    brand: 'Apple',
    price: 301279,
    originalPrice: 313599,
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Mercantile Official Warranty',
    stock: 18,
    isPopular: false,
    specs: {
      Display: '6.1 inches Super Retina XDR OLED',
      Processor: 'Apple A16 Bionic (4 nm)',
      Camera: '48MP Main + 12MP Ultrawide',
      Battery: '3877 mAh with 20W fast charge',
      Features: 'Dynamic Island, USB Type-C 2.0 interface'
    }
  },
  {
    id: 'galaxy-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'smartphones',
    brand: 'Samsung',
    price: 391999,
    originalPrice: 403199,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1610945415295-d9b226b150c6?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Samsung Genuine Warranty',
    stock: 8,
    isPopular: true,
    specs: {
      Display: '6.8 inches Dynamic AMOLED 2X, 120Hz',
      Processor: 'Snapdragon 8 Gen 3 for Galaxy',
      Camera: '200MP Main + 50MP + 10MP + 12MP',
      Battery: '5000 mAh with 45W fast charge',
      Build: 'Titanium Frame with S-Pen'
    }
  },
  {
    id: 'galaxy-a55-5g',
    name: 'Samsung Galaxy A55 5G',
    category: 'smartphones',
    brand: 'Samsung',
    price: 139999,
    originalPrice: 145599,
    image: 'https://images.unsplash.com/photo-1565849328638-797ef57d577e?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1573148195900-7845dcb9b127?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Airlink Pakistan Warranty',
    stock: 15,
    isPopular: true,
    specs: {
      Display: '6.6 inches Super AMOLED, 120Hz',
      Processor: 'Samsung Exynos 1480 (4nm)',
      Camera: '50MP OIS Main + 12MP Wide + 5MP Macro',
      Battery: '5000 mAh with 25W Super Fast Charging',
      Build: 'Corning Gorilla Glass Victus+ & Metal Frame'
    }
  },
  {
    id: 'galaxy-a05s',
    name: 'Samsung Galaxy A05s',
    category: 'smartphones',
    brand: 'Samsung',
    price: 38639,
    originalPrice: 40879,
    image: 'https://images.unsplash.com/photo-1550654848-1110f377c4b7?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Samsung Pakistan Warranty',
    stock: 28,
    isPopular: false,
    specs: {
      Display: '6.7 inches PLS LCD, 90Hz',
      Processor: 'Qualcomm Snapdragon 680 4G',
      Camera: '50MP Main + 2MP Macro + 2MP Depth',
      Battery: '5000 mAh with 25W Fast Charge'
    }
  },
  {
    id: 'infinix-note-40-pro',
    name: 'Infinix Note 40 Pro',
    category: 'smartphones',
    brand: 'Infinix',
    price: 78399,
    originalPrice: 81759,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Carlcare Official Warranty',
    stock: 18,
    isPopular: true,
    specs: {
      Display: '6.78 inches AMOLED, 3D Curved 120Hz',
      Processor: 'MediaTek Helio G99 Ultimate',
      Camera: '108MP OIS Main + 2MP + 2MP',
      Battery: '5000 mAh with 70W Multi-Charge',
      Charging: '20W Wireless MagCharge Included'
    }
  },
  {
    id: 'infinix-hot-40-pro',
    name: 'Infinix Hot 40 Pro',
    category: 'smartphones',
    brand: 'Infinix',
    price: 48159,
    originalPrice: 50399,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Carlcare Official Warranty',
    stock: 32,
    isPopular: false,
    specs: {
      Display: '6.78 inches IPS LCD, 120Hz HyperVision',
      Processor: 'MediaTek Helio G99 (6nm)',
      Camera: '108MP Portrait Main + 2MP Macro + AI Lens',
      Battery: '5000 mAh with 33W Fast Charging',
      Gaming: 'XBOOST Gaming Engine Optimization'
    }
  },
  {
    id: 'vivo-v30-5g',
    name: 'Vivo V30 5G',
    category: 'smartphones',
    brand: 'Vivo',
    price: 145599,
    originalPrice: 151199,
    image: 'https://images.unsplash.com/photo-1574755393849-623942399933?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Vivo Official Warranty',
    stock: 15,
    isPopular: true,
    specs: {
      Display: '6.78 inches AMOLED, 1.5K, 120Hz',
      Processor: 'Qualcomm Snapdragon 7 Gen 3',
      Camera: '50MP Aura Portrait + 50MP Wide + 50MP Selfie',
      Battery: '5000 mAh with 80W FlashCharge',
      Design: 'Fluorite AG Glass back cover'
    }
  },
  {
    id: 'vivo-y27s',
    name: 'Vivo Y27s 4G',
    category: 'smartphones',
    brand: 'Vivo',
    price: 50399,
    originalPrice: 52639,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1574755393849-623942399933?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Vivo Pakistan Warranty',
    stock: 20,
    isPopular: false,
    specs: {
      Display: '6.64 inches IPS LCD, 90Hz FHD+',
      Processor: 'Qualcomm Snapdragon 680',
      Camera: '50MP Dual Camera + 2MP Depth',
      Battery: '5000 mAh with 44W FlashCharge'
    }
  },
  {
    id: 'tecno-camon-30-pro',
    name: 'Tecno Camon 30 Pro 5G',
    category: 'smartphones',
    brand: 'Tecno',
    price: 100799,
    originalPrice: 106399,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Tecno Official Warranty',
    stock: 14,
    isPopular: true,
    specs: {
      Display: '6.78 inches AMOLED, 144Hz AMOLED',
      Processor: 'MediaTek Dimensity 8200 Ultimate 5G',
      Camera: '50MP Sony IMX890 OIS + 50MP Wide + 50MP Selfie',
      Battery: '5000 mAh with 70W Ultra Charge',
      Audio: 'Dual Speakers with Dolby Atmos'
    }
  },
  {
    id: 'tecno-spark-20-pro-plus',
    name: 'Tecno Spark 20 Pro Plus',
    category: 'smartphones',
    brand: 'Tecno',
    price: 55999,
    originalPrice: 58239,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Tecno Pakistan Warranty',
    stock: 24,
    isPopular: false,
    specs: {
      Display: '6.78 inches Curved AMOLED, 120Hz',
      Processor: 'MediaTek Helio G99 Ultimate',
      Camera: '108MP Ultra Sensing + 32MP Eye Selfie',
      Battery: '5000 mAh with 33W Super Charge'
    }
  },
  {
    id: 'realme-12-plus',
    name: 'Realme 12 Plus 5G',
    category: 'smartphones',
    brand: 'Realme',
    price: 83999,
    originalPrice: 89599,
    image: 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1610945415295-d9b226b150c6?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Realme Pakistan Warranty',
    stock: 11,
    isPopular: false,
    specs: {
      Display: '6.67 inches AMOLED, 120Hz HDR10+',
      Processor: 'MediaTek Dimensity 7050 5G',
      Camera: '50MP Sony LYT-600 OIS + 8MP + 2MP',
      Battery: '5000 mAh with 67W SuperVOOC Charge',
      Design: 'Luxury Watch-inspired Vegan Leather'
    }
  },
  {
    id: 'realme-c67',
    name: 'Realme C67 4G',
    category: 'smartphones',
    brand: 'Realme',
    price: 44799,
    originalPrice: 47039,
    image: 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Realme Official Warranty',
    stock: 19,
    isPopular: false,
    specs: {
      Display: '6.72 inches IPS LCD, 90Hz, 950 nits',
      Processor: 'Qualcomm Snapdragon 685 (6nm)',
      Camera: '108MP 3x In-sensor Zoom Camera',
      Battery: '5000 mAh with 33W SUPERVOOC Charge'
    }
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12 5G',
    category: 'smartphones',
    brand: 'OnePlus',
    price: 240799,
    originalPrice: 246399,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Mercantile Pakistan Official Warranty',
    stock: 6,
    isPopular: true,
    specs: {
      Display: '6.82 inches LTPO AMOLED, 2K, 120Hz',
      Processor: 'Qualcomm Snapdragon 8 Gen 3',
      Camera: '50MP LYT-808 + 64MP Periscope + 48MP Wide',
      Battery: '5400 mAh with 100W SUPERVOOC Charge',
      Cooperation: '4th Gen Hasselblad Camera system'
    }
  },
  {
    id: 'oppo-a78',
    name: 'Oppo A78 4G',
    category: 'smartphones',
    brand: 'Oppo',
    price: 61599,
    originalPrice: 63839,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Oppo Official Warranty',
    stock: 22,
    isPopular: false,
    specs: {
      Display: '6.43 inches AMOLED, 90Hz Gorilla Glass 5',
      Processor: 'Qualcomm Snapdragon 680',
      Camera: '50MP Main + 2MP Depth',
      Battery: '5000 mAh with 67W SUPERVOOC Charge',
      Memory: '8GB RAM + 8GB Extended RAM, 256GB ROM'
    }
  },
  {
    id: 'redmi-note-13-pro',
    name: 'Xiaomi Redmi Note 13 Pro',
    category: 'smartphones',
    brand: 'Xiaomi',
    price: 72799,
    originalPrice: 75039,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Mi Pakistan Official Warranty',
    stock: 25,
    isPopular: false,
    specs: {
      Display: '6.67 inches AMOLED, 120Hz',
      Processor: 'MediaTek Helio G99-Ultra',
      Camera: '200MP Main + 8MP Ultrawide + 2MP Macro',
      Battery: '5000 mAh with 67W Turbo Charge',
      Storage: '256GB Storage with 8GB RAM'
    }
  },
  {
    id: 'redmi-13c',
    name: 'Xiaomi Redmi 13C',
    category: 'smartphones',
    brand: 'Xiaomi',
    price: 33599,
    originalPrice: 35839,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Phone 18 Official Mi Warranty',
    stock: 40,
    isPopular: false,
    specs: {
      Display: '6.74 inches IPS LCD, 90Hz Fluid Refresh',
      Processor: 'MediaTek Helio G85 Gaming Processor',
      Camera: '50MP Quad AI Triple Camera',
      Battery: '5000 mAh with 18W Type-C Input',
      Storage: '6GB RAM + 128GB Internal Storage'
    }
  },
  {
    id: 'macbook-air-m3',
    name: 'Apple MacBook Air M3 (13-inch)',
    category: 'laptops',
    brand: 'Apple',
    price: 334879,
    originalPrice: 341599,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: false,
    warranty: '1 Year Apple International Warranty',
    stock: 5,
    isPopular: true,
    specs: {
      Processor: 'Apple M3 Chip (8-core CPU, 10-core GPU)',
      Memory: '8GB Unified Memory',
      Storage: '256GB SSD',
      Display: '13.6-inch Liquid Retina Display',
      Keyboard: 'Magic Keyboard with Touch ID'
    }
  },
  {
    id: 'redmi-watch-4',
    name: 'Xiaomi Redmi Watch 4 Smart Watch',
    category: 'wearables',
    brand: 'Xiaomi',
    price: 20719,
    originalPrice: 21278,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: false,
    warranty: '6 Months Brand Warranty',
    stock: 15,
    isPopular: false,
    specs: {
      Display: '1.97-inch LTPS AMOLED, 60Hz',
      Battery: 'Up to 20 days battery life',
      Sensors: 'Heart Rate, SpO2, Sleep Monitor',
      Features: 'Bluetooth Calling, GPS, 150+ Sports Modes',
      WaterProof: '5ATM Water Resistance'
    }
  },
  {
    id: 'soundcore-r50i',
    name: 'Anker Soundcore R50i TWS Earbuds',
    category: 'audio',
    brand: 'Anker',
    price: 6159,
    originalPrice: 6495,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1627989396577-1c2109673de8?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: false,
    warranty: '12 Months Airlink Official Warranty',
    stock: 40,
    isPopular: false,
    specs: {
      Drivers: 'Extra-bass 10mm Golden Drivers',
      Battery: '10 Hours Playtime (30 Hours with Case)',
      Bluetooth: 'Bluetooth 5.3 with Instant Connect',
      Waterproof: 'IPX5 Water Resistant',
      Controls: 'Smart Touch Custom Controls'
    }
  },
  {
    id: 'galaxy-watch-6',
    name: 'Samsung Galaxy Watch 6 LTE',
    category: 'wearables',
    brand: 'Samsung',
    price: 61599,
    originalPrice: 63839,
    image: 'https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1507764996123-c58265013c2f?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: false,
    warranty: '1 Year Samsung Pakistan Warranty',
    stock: 10,
    isPopular: true,
    specs: {
      Display: '1.5-inch Super AMOLED Display',
      OS: 'Android Wear OS 4 with One UI 5',
      Sensors: 'Samsung BioActive (HR, SpO2, ECG)',
      Connectivity: '4G LTE + Bluetooth + Wi-Fi',
      Material: 'Armor Aluminum case with Sport Band'
    }
  },
  {
    id: 'nokia-105-4g',
    name: 'Nokia 105 4G (Keypad Button Mobile)',
    category: 'smartphones',
    brand: 'Nokia',
    price: 5039,
    originalPrice: 5599,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Nokia Pakistan Official Warranty',
    stock: 45,
    isPopular: true,
    specs: {
      Display: '1.8 inches QVGA Display',
      Network: 'Dual SIM 4G VoLTE Support',
      Utility: 'Built-in Torch, FM Wireless Radio, Snake Game',
      Battery: '1450 mAh Removable Battery'
    }
  },
  {
    id: 'nokia-g42-5g',
    name: 'Nokia G42 5G (PTA Approved Touch Mobile)',
    category: 'smartphones',
    brand: 'Nokia',
    price: 44799,
    originalPrice: 48159,
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1573148195900-7845dcb9b127?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Nokia Official Authorized Warranty',
    stock: 15,
    isPopular: false,
    specs: {
      Display: '6.56 inches 90Hz HD+ IPS Display',
      Processor: 'Snapdragon 480+ 5G (8nm)',
      Camera: '50MP Triple AI Camera with Depth Sensor',
      Battery: '5000 mAh with QuickCharge 3.0'
    }
  },
  {
    id: 'infinix-smart-8',
    name: 'Infinix Smart 8 (PTA Approved)',
    category: 'smartphones',
    brand: 'Infinix',
    price: 24639,
    originalPrice: 25759,
    image: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Carlcare Official Warranty',
    stock: 35,
    isPopular: false,
    specs: {
      Display: '6.6 inches HD+ 90Hz Magic Ring Display',
      Processor: 'Unisoc T606 Octa-core',
      Camera: '13MP Dual Camera with Ring Flash',
      Battery: '5000 mAh with Type-C charger'
    }
  },
  {
    id: 'oppo-a18',
    name: 'Oppo A18 (PTA Approved)',
    category: 'smartphones',
    brand: 'Oppo',
    price: 33599,
    originalPrice: 36959,
    image: 'https://images.unsplash.com/photo-1598327106026-d9521da673d1?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Oppo Official Airlink Warranty',
    stock: 25,
    isPopular: false,
    specs: {
      Display: '6.56 inches 90Hz Sunlight LCD',
      Processor: 'MediaTek Helio G85',
      Camera: '8MP Main + 2MP Depth',
      Battery: '5000 mAh with Ultra-saving Mode'
    }
  },
  {
    id: 'vivo-y18',
    name: 'Vivo Y18 (PTA Approved)',
    category: 'smartphones',
    brand: 'Vivo',
    price: 37519,
    originalPrice: 39200,
    image: 'https://images.unsplash.com/photo-1574755393849-623942399933?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Vivo Official Warranty',
    stock: 22,
    isPopular: false,
    specs: {
      Display: '6.56 inches 90Hz High Brightness screen',
      Processor: 'MediaTek Helio G85',
      Camera: '50MP Ultra Clear Main Camera',
      Battery: '5000 mAh with 15W charging'
    }
  },
  {
    id: 'galaxy-a15',
    name: 'Samsung Galaxy A15 (PTA Approved)',
    category: 'smartphones',
    brand: 'Samsung',
    price: 54879,
    originalPrice: 58239,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Samsung Airlink Warranty',
    stock: 20,
    isPopular: false,
    specs: {
      Display: '6.5 inches Super AMOLED 90Hz Display',
      Processor: 'MediaTek Helio G99',
      Camera: '50MP Main + 5MP Wide + 2MP Macro',
      Battery: '5000 mAh with 25W charging'
    }
  },
  {
    id: 'iphone-13',
    name: 'Apple iPhone 13 (PTA Approved)',
    category: 'smartphones',
    brand: 'Apple',
    price: 240799,
    originalPrice: 251999,
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Mercantile Official Apple Warranty',
    stock: 8,
    isPopular: false,
    specs: {
      Display: '6.1 inches Super Retina XDR OLED',
      Processor: 'Apple A15 Bionic',
      Camera: 'Dual 12MP Wide and Ultra Wide Cameras',
      Battery: '3240 mAh with MagSafe Charging'
    }
  },
  {
    id: 'itel-p55-plus',
    name: 'Itel P55 Plus (PTA Approved)',
    category: 'smartphones',
    brand: 'Itel',
    price: 30239,
    originalPrice: 32479,
    image: 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Carlcare Pakistan Warranty',
    stock: 30,
    isPopular: false,
    specs: {
      Display: '6.6 inches 90Hz Punch-Hole Screen',
      Processor: 'Unisoc T606',
      Camera: '50MP AI Dual Camera',
      Battery: '5000 mAh with 45W Smart HyperCharge'
    }
  },
  {
    id: 'itel-super-guru-400',
    name: 'Itel Super Guru 400 (Keypad Button Mobile)',
    category: 'smartphones',
    brand: 'Itel',
    price: 3919,
    originalPrice: 4367,
    image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year Carlcare Official Warranty',
    stock: 50,
    isPopular: false,
    specs: {
      Display: '2.4 inches Display, Elegant Metallic Finish',
      Battery: '1200 mAh Long Lasting Battery',
      Features: 'Wireless FM, KingVoicer Speaker, Super Slim build'
    }
  },
  {
    id: 'qmobile-power4',
    name: 'QMobile Power4 (Long Battery Keypad Mobile)',
    category: 'smartphones',
    brand: 'QMobile',
    price: 4479,
    originalPrice: 5039,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year QMobile Pakistan Official Warranty',
    stock: 60,
    isPopular: false,
    specs: {
      Display: '2.4 inches Display screen',
      Battery: '4000 mAh Giant Battery (PowerBank features)',
      Features: 'Four LED Powerful Torch, Dual Sim, Wireless FM'
    }
  },
  {
    id: 'qmobile-lt360',
    name: 'QMobile LT360 (PTA Approved Touch Mobile)',
    category: 'smartphones',
    brand: 'QMobile',
    price: 8959,
    originalPrice: 10079,
    image: 'https://images.unsplash.com/photo-1550654848-1110f377c4b7?auto=format&fit=crop&q=80&w=600',
    imageBack: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=600',
    isPtaApproved: true,
    warranty: '1 Year QMobile Pakistan Authorized Warranty',
    stock: 25,
    isPopular: false,
    specs: {
      Display: '5.0 inches Multi-Touch FWVGA screen',
      Processor: 'Quad-Core 1.3GHz CPU',
      Camera: '5MP Rear with LED Flash + 2MP Selfie',
      Battery: '2000 mAh Removable Battery'
    }
  }
];
