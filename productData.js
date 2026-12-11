// productData.js
const products = [
    {
        id: 1,
        name: "Oven Single Deck 2 Tray",
        category: "Bakery",
        price: 7500000,
        image: [ "https://i.imgur.com/m7XPTgw.png"],
        description: "FEASBAKE Oven Single Deck merupakan mesin pemanggang profesional yang dirancang untuk memenuhi kebutuhan produksi bakery dan bisnis HORECA. Dilengkapi dengan sistem pengaturan suhu bagian atas dan bawah secara terpisah, mesin ini memberikan fleksibilitas dalam proses pemanggangan berbagai jenis produk. Dengan kapasitas 2 tray dan rentang suhu hingga 300°C, oven ini cocok digunakan untuk memanggang roti, pastry, cookies, brownies, cake, dan berbagai produk bakery lainnya. Memiliki desain yang compact serta konsumsi daya listrik hanya 100 watt, oven ini menjadi pilihan praktis untuk mendukung operasional bakery, café, restoran, dan usaha kuliner.",
        specs: {
        "Model": "FB0D102G",
        "Tray Capacity": "2 Trays",
        "Temperature Range": "0–300°C",
        "Temperature Control": "Digital Touchscreen",
        "Heating Control": "Independent Top & Bottom Temperature",
        "Heating System": "Gas",
        "Gas Consumption": "30 MJ/h",
        "Electrical Power": "100 W",
        "Voltage": "220 V",
        "Dough Capacity": "20 kg",
        "Net Weight": "109 kg",
        "Machine Dimensions": "1340 × 900 × 620 mm",
        "Warranty": "1 Year",
        "Application": "Commercial Bakery & HORECA"
        }
    },
    {
        id: 2,
        name: "Oven Double Deck",
        category: "Bakery",
        price: 15000000,
        image: [ "https://i.imgur.com/DigWh5J.png", "https://i.imgur.com/nCikQaF.png" ],
        description: "FEASBAKE Oven Double Deck merupakan mesin pemanggang profesional yang dirancang untuk mendukung kebutuhan produksi bakery dan bisnis HORECA dengan kapasitas lebih besar. Dilengkapi dengan dua ruang pemanggangan (deck), mesin ini memungkinkan proses pemanggangan dilakukan secara bersamaan sehingga membantu meningkatkan efisiensi dan produktivitas kerja. Cocok digunakan untuk memanggang berbagai jenis produk seperti roti, cake, cookies, brownies, pastry, dan aneka produk bakery lainnya. Dengan desain yang praktis dan kapasitas pemanggangan yang lebih optimal, oven ini menjadi pilihan tepat untuk bakery, café, restoran, hotel, maupun usaha kuliner.",
        specs: {
        "Kategori": "Mesin Bakery",
        "Jenis Mesin": "Oven Double Deck",
        "Konfigurasi": "2 Tingkat Pemanggangan",
        "Aplikasi": "Pemanggangan Komersial",
        "Penggunaan": "Bakery, Café, Restoran, Hotel, dan HORECA",
        "Informasi Teknis": "Untuk informasi mengenai kapasitas, dimensi, daya listrik, konsumsi gas, dan fitur mesin, silakan hubungi tim sales FEASBAKE."
        }
    },
    {
        id: 3,
        name: "Trolley Rack 32 trays",
        category: "Bakery",
        price: 5000000,
        image: [ "https://i.imgur.com/epFThzG.png"],
    },
    {
        id: 4,
        name: "Proofer 13 Tray",
        category: "Bakery",
        price: 5000000,
        image: [ "https://i.imgur.com/HWr04ki.png" ], 
        description: "Proofer 13 Tray merupakan mesin untuk proses fermentasi dan pengembangan adonan roti sebelum proses pemanggangan. Dirancang untuk membantu proses proofing dalam kegiatan produksi bakery.",
        specs: {
          "Capacity": "13 Trays",
          "Dimension": "500 × 700 × 1610 mm",
          "Voltage": "220 V",
          "Frequency": "50 Hz",
          "Power": "2.6 kW"
        }
    },
    {
        id: 5,
        name: "Proofer 16 Tray",
        category: "Bakery",
        price: 6000000,
        image: [ "https://i.imgur.com/HWr04ki.png" ], 
        description: "Proofer 16 Tray merupakan mesin untuk proses fermentasi dan pengembangan adonan roti sebelum proses pemanggangan. Cocok untuk kebutuhan produksi bakery dengan kapasitas lebih besar.",
        specs: {
          "Capacity": "16 Trays",
          "Dimension": "500 × 700 × 1880 mm",
          "Voltage": "220 V",
          "Frequency": "50 Hz",
          "Power": "2.6 kW"
        }
    },
    {
        id: 6,
        name: "Rotary Rack Oven",
        category: "Bakery",
        price: 220000000,
        image: [ "https://i.imgur.com/NsfuGif.jpeg"],
        description: "FEASBAKE Rotary Rack Oven 32 Tray merupakan mesin pemanggang profesional yang dirancang untuk memenuhi kebutuhan produksi bakery dalam skala menengah hingga besar. Dilengkapi dengan sistem rak berputar (rotating rack), oven ini membantu menghasilkan proses pemanggangan yang lebih merata pada seluruh tray. Kapasitas hingga 32 tray memungkinkan pengguna memanggang produk dalam jumlah besar sekaligus, sehingga meningkatkan efisiensi dan produktivitas produksi. Cocok digunakan untuk memanggang berbagai jenis produk seperti roti, pastry, cookies, cake, dan aneka produk bakery lainnya. Dengan kapasitas besar dan sistem pemanggangan yang praktis, Rotary Rack Oven FEASBAKE menjadi solusi ideal untuk bakery komersial, pabrik roti, hotel, restoran, dan bisnis HORECA.",
        specs: {
        "Tipe": "FB-32RG",
        "Kapasitas": "32 Tray",
        "Ukuran Tray": "400 × 600 mm",
        "Sistem Pemanggangan": "Rotary / Rak Berputar",
        "Rentang Suhu": "20–300°C",
        "Voltage": "380 V",
        "Dimensi Mesin": "1660 × 2600 × 2420 mm",
        "Aplikasi": "Pemanggangan Komersial dan Industri",
        "Jenis Produk": "Roti, Pastry, Cookies, Cake, dan Produk Bakery Lainnya",
        "Sistem Pemanas": "Menyesuaikan tipe mesin",
        "Sumber Energi": "Menyesuaikan tipe mesin",
        "Daya Listrik": "Hubungi tim FEASBAKE",
        "Konsumsi Gas": "Hubungi tim FEASBAKE",
        "Tipe Lainnya": "FB-12RG (12 Tray), FB-16RG (16 Tray), FB-64RG (64 Tray)"
        }
    },
    {
        id: 7,
        name: "Standing Dough Sheeter",
        category: "Bakery",
        price: 40000000,
        image: [ "https://i.imgur.com/GAC5njh.png"],
        description: "Standing Dough Sheeter merupakan mesin untuk menipiskan dan meratakan adonan secara merata dengan ketebalan yang dapat disesuaikan. Cocok digunakan untuk berbagai kebutuhan produksi bakery dan pastry.",
        specs: {
          "Power": "0.55 kW",
          "Voltage": "220 V",
          "Conveyor Belt Size": "500 × 2000 mm",
          "Maximum Rolling Capacity": "6.5 kg",
          "Folded Size": "880 × 1600 mm",
          "Expanded Size": "2550 × 1180 mm",
          "Machine Dimension": "820 × 2550 × 1180 mm"
        }
    },
    {
        id: 8,
        name: "Oven Pan Non-Stick Perforated Oven Tray",
        category: "Bakery",
        price: 200000,
        image: ["https://i.imgur.com/p9fXLIE.png"],
        description: "Oven Pan Non-Stick Perforated Oven Tray merupakan loyang berlubang dengan lapisan Teflon anti lengket. Terbuat dari aluminized steel dan cocok digunakan untuk memanggang roti maupun pastry.",
        specs: {
          "Dimension": "400 × 600 × 30 mm",
          "Thickness": "1.0 mm",
          "Coating": "Teflon",
          "Material": "Aluminized Steel"
        }
  },
  {
        id: 9,
        name: "Egg Mixer 7L",
        category: "Bakery",
        price: 7500000,
        image: ["https://i.imgur.com/0cnmGj1.png"],
        description: "Egg Mixer 7L merupakan mesin pengocok berkapasitas 7 liter untuk mengocok telur, krim, dan adonan ringan. Cocok digunakan untuk usaha bakery skala kecil hingga menengah.",
        specs: {
          "Voltage": "220-240 V / 110 V",
          "Frequency": "50 / 60 Hz",
          "Power": "350 W",
          "Machine Dimension": "410 × 250 × 425 mm",
          "Package Size": "475 × 300 × 500 mm",
          "Weight": "16 kg"
        }
  },
  {
        id: 10,
        name: "80L Dough Mixer",
        category: "Bakery",
        price: 25000000,
        image: ["https://i.imgur.com/WkFCavS.png"],
        description: "80L Dough Mixer merupakan mesin pengaduk adonan berkapasitas besar dengan dua pilihan kecepatan. Cocok digunakan untuk produksi roti dalam jumlah banyak.",
        specs: {
          "Power": "3.2 kW",
          "Voltage": "380 V (3 Phase)",
          "Frequency": "50 / 60 Hz",
          "Flour Capacity": "33 kg",
          "Hook Speed": "150 / 200 r/min",
          "Bowl Speed": "12 / 20 r/min",
          "Machine Dimension": "880 × 560 × 1100 mm"
        }
  },
  {
        id: 11,
        name: "10L Food Mixer",
        category: "Bakery",
        price: 7500000,
        image: ["https://i.imgur.com/TrWAOdB.png"],
        description: "10L Food Mixer merupakan mesin pengaduk serbaguna dengan tiga pilihan kecepatan. Cocok digunakan untuk mencampur adonan dan berbagai bahan bakery.",
        specs: {
          "Power": "0.55 kW",
          "Voltage": "220 V",
          "Frequency": "50 Hz",
          "Flour Capacity": "4 kg",
          "Speed": "125 / 225 / 404 r/min",
          "Net Weight": "70 kg",
          "Machine Dimension": "527 × 435 × 697 mm"
        }
  },
  {
        id: 12,
        name: "Pizza Oven Single Deck 1 Tray",
        category: "Bakery",
        price: 8000000,
        image: ["https://i.imgur.com/KaL4Se6.png"],
        description: "Pizza Oven Single Deck 1 Tray merupakan oven dengan 1 deck dan 1 loyang untuk memanggang pizza. Cocok digunakan untuk usaha pizza dan bakery skala kecil.",
        specs: {
          "Capacity": "1 Deck 1 Tray",
          "Power": "3.2 kW",
          "Voltage": "220 V",
          "Chamber Size": "640 × 455 × 180 mm",
          "Machine Dimension": "945 × 605 × 485 mm"
        }
  },
  {
        id: 13,
        name: "Pizza Oven Double Deck 2 Tray",
        category: "Bakery",
        price: 16000000,
        image: ["https://i.imgur.com/JbyXulJ.png"],
        description: "Pizza Oven Double Deck 2 Tray merupakan oven dengan 2 deck dan 2 loyang untuk kapasitas pemanggangan yang lebih besar. Cocok digunakan untuk usaha pizza dan bakery.",
        specs: {
          "Capacity": "2 Deck 2 Tray",
          "Power": "6.4 kW",
          "Voltage": "220 V",
          "Chamber Size": "640 × 455 × 180 mm",
          "Machine Dimension": "945 × 605 × 815 mm"
        }
  },
  {
        id: 14,
        name: "31 Pcs 12mm Toast Bread Slicer",
        category: "Bakery",
        price: 8500000,
        image: ["https://i.imgur.com/MIXz8Sa.png"],
        description: "31 Pcs 12mm Toast Bread Slicer merupakan mesin pemotong roti tawar dengan 31 mata pisau yang menghasilkan irisan setebal 12 mm secara rapi dan seragam.",
        specs: {
          "Power": "0.37 kW",
          "Frequency": "50 Hz",
          "Blade Pieces": "31",
          "Slice Thickness": "12 mm",
          "Net Weight": "59 kg",
          "Machine Dimension": "650 × 660 × 760 mm"
        }
  },
  {
        id: 15,
        name: "32 Trays Gas Rotary Rack Oven",
        category: "Bakery",
        price: 40000000, 
        image: [],
        description: "32 Trays Gas Rotary Rack Oven merupakan oven rak putar berbahan bakar gas berkapasitas 32 loyang. Cocok digunakan untuk produksi bakery skala besar.",
        specs: {
          "Model": "FB-32RG",
          "Power Source": "Gas",
          "Capacity": "32 Trays",
          "Power": "3 kW",
          "Voltage": "380 V",
          "Power Consumption": "7.5 m³/h",
          "Temperature Range": "20 - 300 °C",
          "Machine Dimension": "1660 × 2600 × 2420 mm"
        }
  },
];
