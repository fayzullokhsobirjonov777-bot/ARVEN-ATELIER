export const MARQUEE_1 = ["Italyan juni", "Mo'g'uliston kashmiri", "Tut ipagi", "Qo'lda tikilgan", "Goodyear welt", "Toshkent atelyesi"]
export const MARQUEE_2 = ["Kuz — Qish 2026", "Shaxsiy bichim", "Bepul moslashtirish", "14 kun qaytarish", "Shu kuni yetkazish"]

export const STEPS = [["Mato tanlash va tekshirish", 5], ["Andaza va bichish", 9], ["Qo'lda tikish va astar", 32, 1], ["Bug'lash va pardozlash", 8]]

export const LOOKS = [["lb1", "Obraz I", "Xaki chinos, denim"], ["lb2", "Obraz II", "Denim va charm botinka"], ["lb3", "Obraz III", "Bomber va chinos"], ["lb4", "Obraz IV", "Katak jun palto"], ["lb5", "Obraz V", "Charm va qora denim"], ["lb6", "Obraz VI", "Pastel sviter, denim"]]

export const SEARCH_SUGGESTIONS = ['Palto', 'Kashmir', 'Charm', 'Tufli', 'Sumka', 'Soat', 'Kamar', "Ko'zoynak"]

export const MATERIALS = [
 {k:"Merino jun",img:'mat-wool',o:"Yangi Zelandiya · tola 17,5 mikron",d:"Ekstra-mayin merino teriga tikanmaydi, harorat o'zgarishiga moslashadi va hidni yutmaydi. Paltolar va trikotajimizning asosi.",s:[["Issiqlik",92],["Yumshoqlik",80],["Chidamlilik",78],["Nafas olish",88]],c:[['hand',"30° qo'lda"],['flat',"Yassi quritish"],['iron',"Past harorat"]]},
 {k:"Kashmir",img:'mat-cashmere',o:"Mo'g'uliston · tola 15 mikron",d:"Echkining ostki yungidan qo'lda taralgan. Jundan 8 barobar issiq va ancha yengil — bir echkidan yiliga atigi 150 gramm olinadi.",s:[["Issiqlik",98],["Yumshoqlik",97],["Chidamlilik",60],["Nafas olish",84]],c:[['hand',"Sovuq suvda"],['flat',"Yassi quritish"],['dry',"Kimyoviy tozalash"]]},
 {k:"Tut ipagi",img:'mat-silk',o:"Marg'ilon va Como · 19 momme",d:"Uzun uzluksiz tola tabiiy yaltiroq beradi. Yozda salqin, qishda iliq. Marg'ilon ustalaridan olingan ipakni Italiyada bo'yaymiz.",s:[["Issiqlik",55],["Yumshoqlik",95],["Chidamlilik",62],["Nafas olish",90]],c:[['dry',"Kimyoviy tozalash"],['nobl',"Oqartirmang"],['iron',"Teskari tomondan"]]},
 {k:"Supima paxta",img:'mat-cotton',o:"AQSh, Kaliforniya · uzun tola",d:"Oddiy paxtadan 35% uzunroq tola — shu sababli yuvilgandan keyin ham yumshoq, rangini yo'qotmaydi va g'ijimlanmaydi.",s:[["Issiqlik",45],["Yumshoqlik",86],["Chidamlilik",90],["Nafas olish",94]],c:[['wash',"40° da yuvish"],['iron',"O'rta harorat"],['nobl',"Oqartirmang"]]},
 {k:"Zig'ir",img:'mat-linen',o:"Belgiya, Flandriya",d:"Eng qadimiy tola. Namni tez chiqaradi, issiqda tanani sovutadi. Vaqt o'tgan sari yanada yumshoq bo'ladi.",s:[["Issiqlik",30],["Yumshoqlik",64],["Chidamlilik",88],["Nafas olish",99]],c:[['wash',"30° da yuvish"],['iron',"Yuqori harorat"],['flat',"Osib quritish"]]},
 {k:"Charm",img:'mat-leather',o:"Toskana · o'simlik usulida oshlangan",d:"Xrom ishlatilmaydi: daraxt po'stlog'i taninlari bilan 40 kun davomida oshlanadi. Yillar o'tib noyob patina hosil qiladi.",s:[["Issiqlik",70],["Yumshoqlik",68],["Chidamlilik",98],["Nafas olish",58]],c:[['dry',"Charm tozalash"],['nobl',"Suvdan saqlang"],['flat',"Ilgichda saqlang"]]},
 {k:"Selvedj denim",img:'mat-denim',o:"Yaponiya, Okayama · 13,5 oz",d:"Eski moki dastgohlarida sekin to'qilgan. Indigo bo'yoq kiyilgan sari egasiga xos naqsh bilan ochiladi.",s:[["Issiqlik",60],["Yumshoqlik",55],["Chidamlilik",96],["Nafas olish",76]],c:[['wash',"Teskari, 30°"],['nobl',"Oqartirmang"],['flat',"Osib quritish"]]}
]

export const SIZE_TABLES = {
 w:{h:['O\'lcham','EU','Ko\'krak','Bel','Son'],r:[['XS',34,[80,84],[62,66],[88,92]],['S',36,[84,88],[66,70],[92,96]],['M',38,[88,94],[70,76],[96,102]],['L',40,[94,100],[76,82],[102,108]],['XL',42,[100,106],[82,88],[108,114]],['XXL',44,[106,112],[88,94],[114,120]]]},
 m:{h:['O\'lcham','EU','Ko\'krak','Bel','Bo\'yin'],r:[['XS',44,[84,88],[70,74],[36,37]],['S',46,[88,94],[74,80],[37,38]],['M',48,[94,100],[80,86],[39,40]],['L',50,[100,106],[86,92],[41,42]],['XL',52,[106,112],[92,98],[43,44]],['XXL',54,[112,118],[98,104],[45,46]]]},
 s:{h:['Oyoq','EU','UK','US ayol','US erkak'],r:[[22,35,2.5,5,'—'],[22.5,35.5,3,5.5,'—'],[23,36,3.5,6,'—'],[23.5,37,4,6.5,'—'],[24,38,5,7.5,6],[24.5,38.5,5.5,8,6.5],[25,39,6,8.5,7],[25.5,40,6.5,9,7.5],[26,41,7,9.5,8],[26.5,42,8,10.5,9],[27,42.5,8.5,11,9.5],[27.5,43,9,'—',10],[28,44,9.5,'—',10.5],[28.5,44.5,10,'—',11],[29,45,10.5,'—',11.5],[29.5,46,11,'—',12],[30,47,12,'—',13]]}
}

export const FIT = ['Yaqin', "Me'yoriy", 'Erkin']

export const COLOR_NAMES = [['Qora','#151515'],['Grafit','#2a2a2a'],['Kulrang','#8a8d91'],['Oq','#f4f2ee'],['Krem','#e9dcc9'],['Bej','#d9cbb6'],['Kamel','#a87a4f'],['Konyak','#8b5a33'],['Jigarrang','#5a3a26'],['Shokolad','#3d2a1d'],['Bordo','#5e1b24'],['Vino','#7a2e35'],['Qizil','#c0262b'],['Terrakota','#b0623d'],['Apelsin','#e07a2c'],['Xardal','#c98a3c'],['Pushti','#e8c2cf'],['Pudra','#e1b8a8'],['Zaytun','#5d6b4a'],['Xaki','#4f5a3c'],['Zumrad','#2f6b5a'],['Dengiz','#1f6a7a'],['Osmon','#9bb6d6'],['Denim','#6d8fb5'],['Ko\'k','#2f5aa8'],['To\'q ko\'k','#2f4566'],['Tun ko\'k','#1b2233']]
