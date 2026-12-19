// Mahsulotlar katalogi: c — bo'lim, col — ranglar (birinchisi rasmdagi asl rang),
// z — rang bo'yaladigan vertikal zona, sk — to'yinganlik bo'yicha qat'iy tanlash.
export const CL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const SW = ['35', '36', '37', '38', '39', '40', '41']
export const SM = ['40', '41', '42', '43', '44', '45', '46']

export const PRODUCTS = [
 {id:'w1',n:"Shotland katak palto",c:'ayol',t:'Palto',p:4890000,img:'w-coat',m:"80% merino jun, 20% kashmir",col:['#24303f','#3b2f2a'],sz:CL,out:['XXL'],b:'Yangi'},
 {id:'m1',n:"Klassik kostyum",c:'erkak',t:'Kostyum',p:6450000,img:'m-suit',m:"Super 130's italyan juni",col:['#1b2233','#2a2a2a'],sz:CL,out:['XS'],b:'Atelier'},
 {id:'s1',n:"Qo'sh monk tufli",c:'poyabzal',t:'Tufli',p:3250000,img:'s-monk',m:"Buzoq charmi, Goodyear welt",col:['#6b4128','#1d1512','#5b1f2a','#2f3a55'],z:[.18,.6],sz:SM,out:['46'],b:'Qo\'lda'},
 {id:'w3',n:"Qo'lda to'qilgan poncho",c:'ayol',t:'Poncho',p:2290000,img:'w-floral',m:"100% merino, qo'lda to'qilgan",col:['#efe4d6','#8a6a52'],sz:CL,out:['XL','XXL'],b:'Cheklangan',hot:1},
 {id:'m2',n:"Charm bayker kurtka",c:'erkak',t:'Kurtka',p:5200000,img:'m-biker',m:"Qo'zichoq charmi, ipak astar",col:['#7a4a33','#141414','#5b1f2a','#2f4566'],z:[.34,1],sz:CL,out:[]},
 {id:'w2',n:"Klassik trench",c:'ayol',t:'Trench',p:3650000,img:'w-trench',m:"100% paxta gabardin",col:['#a87a4f','#2b2b2b','#5d6b4a','#7a2e35'],sz:CL,out:['XS']},
 {id:'s5',n:"Nubuk etik",c:'poyabzal',t:'Etik',p:2650000,img:'s-boots',m:"Moylangan nubuk, Vibram tagcharm",col:['#8a5530','#3d2a1d','#4f5a3c','#1c1c1c'],z:[.4,1],sz:SM,out:['40']},
 {id:'m3',n:"Katak uch qismli kostyum",c:'erkak',t:'Kostyum',p:7300000,img:'m-check',m:"100% Shotlandiya juni",col:['#2d4067','#41454f'],sz:CL,out:['XXL'],b:'Atelier'},
 {id:'a1',n:"Top-handle charm sumka",c:'aksessuar',t:'Sumka',p:3750000,img:'a-bag',m:"Saffiano charm, latun furnitura",col:['#c0262b','#141414','#d9cbb6','#2f4566','#5d6b4a','#c98a3c'],sz:['Bitta'],out:[],b:'Yangi'},
 {id:'w4',n:"Yengil pufer kurtka",c:'ayol',t:'Kurtka',p:1980000,img:'w-jumpsuit',m:"G'oz pati, suv o'tkazmaydigan",col:['#e9dcc9','#6f9a94'],sz:CL,out:[]},
 {id:'s2',n:"Kristall to'y tuflisi",c:'poyabzal',t:'Tufli',p:2890000,img:'s-bridal',m:"Atlas, qo'lda qadalgan kristallar",col:['#e9e4dc'],sz:SW,out:['35'],b:'Cheklangan',hot:1},
 {id:'m5',n:"Konyak charm kurtka",c:'erkak',t:'Kurtka',p:4950000,img:'m-leather',m:"Anilin charm",col:['#8b5a33'],sz:CL,out:['S']},
 {id:'w5',n:"Terrakota bomber",c:'ayol',t:'Bomber',p:1450000,img:'w-ruffle',m:"Ipak-neylon, yengil astar",col:['#b0623d','#2a2a2a','#2f4566','#5d6b4a'],z:[.2,1],sz:CL,out:[]},
 {id:'m6',n:"Zamsh kurtka",c:'erkak',t:'Kurtka',p:3990000,img:'m-suede',m:"Echki zamshi",col:['#a5683b','#4f5a3c','#2f3a55','#5b1f2a'],z:[.14,.62],sz:CL,out:['XXL']},
 {id:'s6',n:"Chelsi botinka",c:'poyabzal',t:'Botinka',p:2450000,img:'s-chelsea',m:"Zamsh, elastik bort",col:['#8c5a35','#222','#6b6f74','#5b1f2a'],sz:SW,out:[]},
 {id:'w6',n:"Denim kurtka",c:'ayol',t:'Kurtka',p:1290000,img:'w-denim',m:"Selvedj denim, vel'vet yoqa",col:['#2f4566','#8a5a2e'],sz:CL,out:['XS']},
 {id:'m8',n:"Kamel blazer",c:'erkak',t:'Blazer',p:3400000,img:'m-blazer',m:"Kashmir aralash jun",col:['#b07a4a'],sz:CL,out:[]},
 {id:'s3',n:"Gulli stiletto",c:'poyabzal',t:'Tufli',p:1790000,img:'s-floral',m:"Jakkard mato, charm ichlik",col:['#2f5aa8'],sz:SW,out:['41']},
 {id:'w9',n:"Merino sviter",c:'ayol',t:'Sviter',p:1350000,img:'w-knit',m:"100% ekstra-mayin merino",col:['#e07a2c','#7a2e35','#2f6b5a','#2f4566'],sk:1,sz:CL,out:[]},
 {id:'m7',n:"Jun bomber",c:'erkak',t:'Bomber',p:2150000,img:'m-bomber',m:"Jun aralash, ipak astar",col:['#5b1f2a','#1b1b1b'],sz:CL,out:['XS','XXL']},
 {id:'w7',n:"Pudra rang shim",c:'ayol',t:'Shim',p:1690000,img:'w-silk',m:"Jun-krep, 98% jun",col:['#e1b8a8'],sz:CL,out:[]},
 {id:'s4',n:"Qora klassik lodochka",c:'poyabzal',t:'Tufli',p:1590000,img:'s-pump',m:"Lak charm, 9 sm poshna",col:['#111'],sz:SW,out:[]},
 {id:'m9',n:"Supima futbolka",c:'erkak',t:'Futbolka',p:390000,img:'m-tee',m:"100% Supima paxta",col:['#f4f2ee','#e9dcc9','#9bb6d6','#e1b8a8'],sz:CL,out:[]},
 {id:'w8',n:"Kulrang qalam ko'ylak",c:'ayol',t:"Ko'ylak",p:1890000,img:'w-dress',m:"Trikotaj, 70% viskoza",col:['#b9bcc1'],sz:CL,out:['XXL']},
 {id:'s7',n:"Rangli krossovka",c:'poyabzal',t:'Krossovka',p:1450000,img:'s-runner',m:"Mesh va zamsh",col:['#e9e3d8','#d1543e'],sz:SM,out:[],b:'Yangi'},
 {id:'m10',n:"Og'ir paxta futbolka",c:'erkak',t:'Futbolka',p:420000,img:'m-black',m:"Og'ir paxta, 240 g/m²",col:['#111','#3d2a1d','#1b2233','#4f5a3c'],sz:CL,out:[]},
 {id:'m4',n:"Ko'k slim kostyum",c:'erkak',t:'Kostyum',p:5850000,img:'m-navy',m:"Jun va mohair",col:['#22305a'],sz:CL,out:['XL']},
 {id:'a2',n:"Erkaklar kapsula to'plami",c:'aksessuar',t:"To'plam",p:4200000,img:'a-flat',m:"Etik, kamar, soat va futbolka",col:['#7a4a2e'],sz:['M','L'],out:[]},
 {id:'a3',n:"Charm kartochka hamyon",c:'aksessuar',t:'Hamyon',p:890000,img:'a-wallet',m:"Saffiano buzoq charmi, 6 bo'lim",col:['#1a1a1a','#5a3a26','#2f4566'],sz:['Bitta'],out:[],b:'Yangi'},
 {id:'a4',n:"Avtomatik xronograf soat",c:'aksessuar',t:'Soat',p:8900000,img:'a-watch',m:"Po'lat korpus, charm tasma, safir oyna",col:['#8b5a33','#1a1a1a'],sz:['Bitta'],out:[],b:'Cheklangan',hot:1},
 {id:'a5',n:"Klassik charm kamar",c:'aksessuar',t:'Kamar',p:690000,img:'a-belt',m:"O'simlik usulida oshlangan charm",col:['#8b5a33','#1d1512','#5b1f2a'],sz:['85','90','95','100','105'],out:['105']},
 {id:'a6',n:"Oltin gardishli ko'zoynak",c:'aksessuar',t:"Ko'zoynak",p:1450000,img:'a-sun',m:"Titan gardish, UV400 linza",col:['#3c4a44'],sz:['Bitta'],out:[]},
 {id:'a7',n:"Ipak ro'mollar",c:'aksessuar',t:"Ro'mol",p:1250000,img:'a-scarf',m:"100% tut ipagi, qo'lda ishlangan chet",col:['#c98a3c','#2f6b5a','#7a2e35'],sz:['Bitta'],out:[]},
 {id:'a8',n:"To'qilgan charm tote",c:'aksessuar',t:'Sumka',p:4100000,img:'a-tote',m:"Qo'lda to'qilgan nappa charm",col:['#a5683b','#1a1a1a','#5e1b24','#2f4566'],sz:['Bitta'],out:[],b:'Yangi'},
 {id:'a9',n:"Ofis charm sumkasi",c:'aksessuar',t:'Sumka',p:3900000,img:'a-black',m:"Tekstura charm, po'lat furnitura",col:['#111','#3d2a1d','#1b2233'],sz:['Bitta'],out:[]},
 {id:'a10',n:"Somon shlyapa",c:'aksessuar',t:'Shlyapa',p:650000,img:'a-hat',m:"Tabiiy somon, ipak lenta",col:['#d6b48c'],sz:['S','M','L'],out:['S']},
 {id:'a11',n:"Mini satchel",c:'aksessuar',t:'Sumka',p:2950000,img:'a-satchel',m:"Donador charm, latun to'qalar",col:['#8a8d91'],sz:['Bitta'],out:[]},
 {id:'a12',n:"Charm sling sumka",c:'aksessuar',t:'Sumka',p:2350000,img:'a-sling',m:"Yumshoq buzoq charmi",col:['#a5532f','#1a1a1a','#2f4566','#5d6b4a'],sz:['Bitta'],out:[]},
 {id:'a13',n:"Vintage charm portfel",c:'aksessuar',t:'Portfel',p:3600000,img:'a-brief',m:"Moylangan charm, latun to'qalar",col:['#7a4a2e','#1d1512'],sz:['Bitta'],out:[]},
 {id:'h1',n:"Bordo kashmir palto",c:'ayol',t:'Palto',p:5490000,img:'hero',m:"100% Mo'g'uliston kashmiri",col:['#5e1b24'],sz:CL,out:['XXL'],b:'Bestseller',hot:1},
 {id:'h2',n:"Osmon rang palto",c:'ayol',t:'Palto',p:4650000,img:'hero2',m:"Jun va kashmir, qo'lda tikilgan",col:['#9bb6d6'],sz:CL,out:[]}
]

PRODUCTS.forEach((p, i) => { p.o = i })

export const byId = (id) => PRODUCTS.find((p) => p.id === id)

export const CAT_NAMES = { ayol: 'Ayollar', erkak: 'Erkaklar', poyabzal: 'Poyabzal', aksessuar: 'Aksessuarlar' }

export const TABS = [
  ['all', 'Hammasi'], ['ayol', 'Ayollar'], ['erkak', 'Erkaklar'],
  ['poyabzal', 'Poyabzal'], ['aksessuar', 'Aksessuarlar'], ['wish', 'Sevimlilar']
]
