/* Bank soal Susun Kata: 12 topik x 3 tingkat x 20 kata.
   Format baris: KATA|Arti|cara baca|Contoh kalimat|Arti kalimat|emoji (opsional)
   @id|Nama topik|warna   #1 Mudah, #2 Sedang, #3 Sulit */
window.WORDS_RAW = `
@perjalanan|Perjalanan|#3BB273
#1
BAG|Tas|beg|I packed my bag last night.|Aku mengemas tasku tadi malam.|👜
TRAIN|Kereta|treyn|The train leaves at seven.|Kereta berangkat pukul tujuh.|🚆
SHIP|Kapal|syip|The ship is very big.|Kapal itu sangat besar.|🚢
MAP|Peta|mep|Let me check the map.|Biar aku cek petanya.|🗺️
ROAD|Jalan raya|roud|This road is very long.|Jalan ini sangat panjang.|🛣️
HOTEL|Hotel|ho-tel|Our hotel is near the beach.|Hotel kami dekat pantai.|🏨
TAXI|Taksi|tek-si|We took a taxi to the station.|Kami naik taksi ke stasiun.|🚕
BUS|Bus|bas|The bus is late again.|Busnya terlambat lagi.|🚌
PLANE|Pesawat|pleyn|The plane is ready to fly.|Pesawat siap terbang.|✈️
TRIP|Perjalanan singkat|trip|We had a fun trip to Bali.|Kami melakukan perjalanan seru ke Bali.|🧳
VISA|Visa|vi-sa|You need a visa to enter.|Kamu perlu visa untuk masuk.|
GATE|Gerbang|geyt|Please go to gate five.|Silakan menuju gerbang lima.|
SEAT|Tempat duduk|siit|Is this seat free?|Apakah tempat duduk ini kosong?|💺
TOUR|Tur|tur|The city tour starts at nine.|Tur kota dimulai pukul sembilan.|
BOAT|Perahu|bout|We crossed the river by boat.|Kami menyeberangi sungai dengan perahu.|⛵
CAR|Mobil|kar|My car is in the parking lot.|Mobilku ada di tempat parkir.|🚗
BIKE|Sepeda|baik|I ride my bike to work.|Aku naik sepeda ke tempat kerja.|🚲
TENT|Tenda|tent|We slept in a tent.|Kami tidur di tenda.|⛺
EXIT|Pintu keluar|ek-sit|Where is the exit?|Di mana pintu keluarnya?|
PORT|Pelabuhan|port|The ship arrived at the port.|Kapal tiba di pelabuhan.|⚓
#2
LUGGAGE|Koper / bagasi|la-gij|Don't leave your luggage at the airport.|Jangan tinggalkan kopermu di bandara.|🧳
UMBRELLA|Payung|am-bre-la|Bring an umbrella, it might rain.|Bawa payung, mungkin akan hujan.|☂️
BRIDGE|Jembatan|brij|We crossed the old bridge by bike.|Kami menyeberangi jembatan tua itu naik sepeda.|🌉
SUNRISE|Matahari terbit|san-rais|The sunrise from the mountain was beautiful.|Matahari terbit dari gunung itu indah sekali.|🌅
JOURNEY|Perjalanan|jer-ni|Have a safe journey!|Semoga perjalananmu aman!|
AIRPORT|Bandara|eer-port|We arrived at the airport early.|Kami tiba di bandara lebih awal.|🛫
STATION|Stasiun|stey-syen|The station is crowded today.|Stasiun ramai hari ini.|🚉
PASSPORT|Paspor|pas-port|Don't forget your passport.|Jangan lupa paspormu.|🛂
TICKET|Tiket|ti-ket|I bought two train tickets.|Aku membeli dua tiket kereta.|🎫
TOURIST|Wisatawan|tu-rist|Many tourists visit this temple.|Banyak wisatawan mengunjungi candi ini.|
ISLAND|Pulau|ai-lend|Bali is a beautiful island.|Bali adalah pulau yang indah.|🏝️
CAMERA|Kamera|ke-me-ra|She took photos with her camera.|Dia memotret dengan kameranya.|📷
SUBWAY|Kereta bawah tanah|sab-wey|We took the subway downtown.|Kami naik kereta bawah tanah ke pusat kota.|🚇
HOLIDAY|Liburan|ho-li-dey|Where are you going this holiday?|Kamu mau ke mana liburan ini?|
COMPASS|Kompas|kam-pes|Use a compass to find north.|Pakai kompas untuk mencari arah utara.|🧭
BACKPACK|Ransel|bek-pek|My backpack is too heavy.|Ranselku terlalu berat.|🎒
ARRIVAL|Kedatangan|e-rai-vel|Check the arrival time on the board.|Cek jam kedatangan di papan.|
DELAYED|Tertunda|di-leyd|Our flight is delayed.|Penerbangan kami tertunda.|
FLIGHT|Penerbangan|flait|The flight takes two hours.|Penerbangannya memakan waktu dua jam.|
SOUVENIR|Oleh-oleh|su-ve-nir|I bought a souvenir for my mom.|Aku membeli oleh-oleh untuk ibuku.|🎁
#3
DEPARTURE|Keberangkatan|di-par-cer|The departure gate has changed.|Gerbang keberangkatan sudah berubah.|
BOARDING PASS|Pas naik pesawat|bor-ding pas|Show your boarding pass at the gate.|Tunjukkan pas naik pesawatmu di gerbang.|
DESTINATION|Tujuan|des-ti-ney-syen|Our destination is Yogyakarta.|Tujuan kami adalah Yogyakarta.|
ITINERARY|Rencana perjalanan|ai-ti-ne-re-ri|I wrote our itinerary for three days.|Aku menulis rencana perjalanan untuk tiga hari.|
RESERVATION|Pemesanan|re-ser-vey-syen|I have a reservation for two nights.|Aku punya pemesanan untuk dua malam.|
PASSENGER|Penumpang|pe-sen-jer|Every passenger needs a ticket.|Setiap penumpang perlu tiket.|
SEAT BELT|Sabuk pengaman|siit belt|Please fasten your seat belt.|Silakan pasang sabuk pengamanmu.|
LOST AND FOUND|Barang hilang dan temuan|lost en faund|Ask at the lost and found counter.|Tanyakan di loket barang hilang dan temuan.|
ADVENTURE|Petualangan|ed-ven-cer|Climbing the volcano was a real adventure.|Mendaki gunung berapi itu petualangan sejati.|
SIGHTSEEING|Jalan-jalan melihat tempat wisata|sait-si-ing|We went sightseeing in the old town.|Kami jalan-jalan melihat kota tua.|
CHECK IN|Lapor masuk|cek in|We can check in at two o'clock.|Kami bisa lapor masuk pukul dua.|
ROUND TRIP|Pulang pergi|raund trip|A round trip ticket is cheaper.|Tiket pulang pergi lebih murah.|
TRAVEL AGENT|Agen perjalanan|tre-vel ey-jent|The travel agent booked our hotel.|Agen perjalanan memesankan hotel kami.|
ACCOMMODATION|Penginapan|e-ko-mo-dey-syen|The price includes accommodation.|Harganya sudah termasuk penginapan.|
EXCHANGE RATE|Kurs mata uang|eks-ceynj reyt|The exchange rate is good today.|Kurs mata uang bagus hari ini.|
GUIDEBOOK|Buku panduan wisata|gaid-buk|The guidebook lists the best beaches.|Buku panduan itu memuat pantai-pantai terbaik.|
TIME ZONE|Zona waktu|taim zoun|Bali is in a different time zone.|Bali berada di zona waktu yang berbeda.|
JET LAG|Lelah karena beda waktu|jet leg|I still have jet lag today.|Hari ini aku masih lelah karena beda waktu.|
CROSSROADS|Persimpangan jalan|kros-rouds|Turn left at the crossroads.|Belok kiri di persimpangan.|
PASSPORT CONTROL|Pemeriksaan paspor|pas-port kon-trol|There was a long line at passport control.|Antrean di pemeriksaan paspor panjang sekali.|
@dapur|Dapur & Makanan|#F2613F
#1
EGG|Telur|eg|I eat an egg every morning.|Aku makan telur setiap pagi.|🥚
RICE|Nasi / beras|rais|Rice is our main food.|Nasi adalah makanan pokok kami.|🍚
SALT|Garam|solt|Add a little salt.|Tambahkan sedikit garam.|🧂
MILK|Susu|milk|The milk is in the fridge.|Susunya ada di kulkas.|🥛
SOUP|Sup|sup|This soup is too hot.|Sup ini terlalu panas.|🍲
CAKE|Kue|keyk|Mom made a chocolate cake.|Ibu membuat kue cokelat.|🍰
SPOON|Sendok|spuun|Can I have a spoon?|Boleh minta sendok?|🥄
FORK|Garpu|fork|Put the fork on the left.|Taruh garpu di sebelah kiri.|🍴
KNIFE|Pisau|naif|Be careful with that knife.|Hati-hati dengan pisau itu.|🔪
BREAD|Roti|bred|I bought fresh bread.|Aku membeli roti segar.|🍞
MEAT|Daging|miit|We don't eat much meat.|Kami tidak banyak makan daging.|🥩
FISH|Ikan|fisy|We had grilled fish for dinner.|Kami makan ikan bakar untuk makan malam.|🐟
TEA|Teh|tii|Would you like some tea?|Mau teh?|🍵
SUGAR|Gula|syu-ger|No sugar in my coffee, please.|Kopiku tanpa gula, ya.|
OIL|Minyak|oil|Heat the oil in the pan.|Panaskan minyak di wajan.|
BOWL|Mangkuk|boul|Pour the soup into a bowl.|Tuang supnya ke mangkuk.|🥣
PLATE|Piring|pleyt|Wash your plate after eating.|Cuci piringmu setelah makan.|🍽️
CORN|Jagung|korn|We grilled corn at night.|Kami membakar jagung di malam hari.|🌽
HONEY|Madu|ha-ni|Honey is sweet and healthy.|Madu itu manis dan sehat.|🍯
JUICE|Jus|juus|I'd like an orange juice.|Aku mau jus jeruk.|🧃
#2
KITCHEN|Dapur|ki-cen|Dad is cooking in the kitchen.|Ayah sedang memasak di dapur.|
CHICKEN|Ayam|ci-ken|Fried chicken is my favorite.|Ayam goreng adalah favoritku.|🍗
NOODLES|Mi|nuu-dels|Let's eat noodles tonight.|Ayo makan mi malam ini.|🍜
GARLIC|Bawang putih|gar-lik|Chop the garlic finely.|Cincang bawang putihnya halus-halus.|🧄
PEPPER|Merica|pe-per|Add salt and pepper.|Tambahkan garam dan merica.|
COOKIE|Kue kering|ku-ki|She baked cookies for Eid.|Dia memanggang kue kering untuk Lebaran.|🍪
BUTTER|Mentega|ba-ter|Spread butter on the bread.|Oles mentega di atas roti.|🧈
CHEESE|Keju|ciiz|This pizza has a lot of cheese.|Piza ini banyak kejunya.|🧀
DINNER|Makan malam|di-ner|Dinner is ready!|Makan malam sudah siap!|
RECIPE|Resep masakan|re-si-pi|Can you share your recipe?|Boleh bagi resepmu?|
KETTLE|Ketel / ceret|ke-tel|Boil water in the kettle.|Rebus air di ketel.|
BOTTLE|Botol|bo-tel|Bring a bottle of water.|Bawa sebotol air.|
DESSERT|Hidangan penutup|di-zert|Ice cream for dessert?|Es krim untuk hidangan penutup?|🍨
COCONUT|Kelapa|kou-ko-nat|Coconut water is refreshing.|Air kelapa itu menyegarkan.|🥥
TOMATO|Tomat|to-mey-to|Slice the tomato thinly.|Iris tomatnya tipis-tipis.|🍅
POTATO|Kentang|po-tey-to|I love mashed potato.|Aku suka kentang tumbuk.|🥔
CARROT|Wortel|ke-ret|Carrots are good for your eyes.|Wortel bagus untuk mata.|🥕
BITTER|Pahit|bi-ter|This coffee is too bitter.|Kopi ini terlalu pahit.|
SANDWICH|Roti isi|send-wic|I made a sandwich for lunch.|Aku membuat roti isi untuk makan siang.|🥪
BANANA|Pisang|be-ne-na|A banana a day is healthy.|Satu pisang sehari itu sehat.|🍌
#3
BREAKFAST|Sarapan|brek-fest|Don't skip breakfast.|Jangan lewatkan sarapan.|
VEGETABLES|Sayuran|vej-te-bels|Eat more vegetables.|Makanlah lebih banyak sayuran.|🥦
DELICIOUS|Lezat|di-li-syes|Your fried rice is delicious!|Nasi gorengmu lezat!|
REFRIGERATOR|Kulkas|ri-fri-je-rey-ter|Keep the milk in the refrigerator.|Simpan susunya di kulkas.|
FRYING PAN|Wajan|frai-ing pen|Heat the frying pan first.|Panaskan wajan dulu.|🍳
CHOPSTICKS|Sumpit|cop-stiks|Can you eat with chopsticks?|Kamu bisa makan pakai sumpit?|🥢
INGREDIENTS|Bahan-bahan|in-grii-di-ents|Prepare all the ingredients first.|Siapkan semua bahannya dulu.|
FRIED RICE|Nasi goreng|fraid rais|Fried rice is easy to make.|Nasi goreng mudah dibuat.|
CUTTING BOARD|Talenan|ka-ting bord|Use a cutting board to chop onions.|Pakai talenan untuk memotong bawang.|
STRAWBERRY|Stroberi|stro-be-ri|This strawberry jam is sweet.|Selai stroberi ini manis.|🍓
WATERMELON|Semangka|wo-ter-me-len|Watermelon is perfect on a hot day.|Semangka cocok di hari yang panas.|🍉
PINEAPPLE|Nanas|pain-e-pel|Pineapple is a little sour.|Nanas agak asam.|🍍
DISHWASHER|Mesin cuci piring|disy-wo-syer|Put the plates in the dishwasher.|Masukkan piringnya ke mesin cuci piring.|
TABLESPOON|Sendok makan|tey-bel-spuun|Add one tablespoon of sugar.|Tambahkan satu sendok makan gula.|
LEFTOVERS|Makanan sisa|left-ou-vers|We ate the leftovers for lunch.|Kami makan sisa makanan untuk makan siang.|
APPETIZER|Hidangan pembuka|e-pe-tai-zer|We ordered spring rolls as an appetizer.|Kami memesan lumpia sebagai hidangan pembuka.|
SOY SAUCE|Kecap asin|soi sos|Add a little soy sauce.|Tambahkan sedikit kecap asin.|
BOILING WATER|Air mendidih|boi-ling wo-ter|Put the noodles in boiling water.|Masukkan mi ke air mendidih.|
VEGETARIAN|Vegetarian|ve-je-te-ri-an|My sister is a vegetarian.|Kakakku seorang vegetarian.|
MICROWAVE|Oven microwave|mai-kro-weyv|Heat the soup in the microwave.|Panaskan sup di microwave.|
@pekerjaan|Pekerjaan|#7C5CDB
#1
JOB|Pekerjaan|job|She found a new job.|Dia mendapat pekerjaan baru.|
BOSS|Atasan|bos|My boss is very kind.|Atasanku sangat baik.|
TEAM|Tim|tiim|Our team works well together.|Tim kami bekerja sama dengan baik.|
CHEF|Koki|syef|The chef cooks delicious food.|Koki itu memasak makanan lezat.|🧑‍🍳
NURSE|Perawat|ners|The nurse is very patient.|Perawat itu sangat sabar.|🧑‍⚕️
PILOT|Pilot|pai-lot|The pilot flies the plane.|Pilot menerbangkan pesawat.|🧑‍✈️
WAGE|Upah|weyj|The daily wage went up.|Upah harian naik.|
TASK|Tugas|task|This task is easy.|Tugas ini mudah.|
SHIFT|Giliran kerja|syift|I work the night shift.|Aku kerja giliran malam.|
HIRE|Merekrut|hai-er|We want to hire two people.|Kami ingin merekrut dua orang.|
QUIT|Berhenti (kerja)|kwit|He quit his job last month.|Dia berhenti dari pekerjaannya bulan lalu.|
BAKER|Tukang roti|bey-ker|The baker wakes up early.|Tukang roti bangun pagi-pagi.|🥖
JUDGE|Hakim|jaj|The judge listened carefully.|Hakim mendengarkan dengan saksama.|⚖️
ACTOR|Aktor|ek-ter|He is a famous actor.|Dia aktor terkenal.|🎭
GUARD|Penjaga|gard|The guard opens the gate.|Penjaga membuka gerbang.|💂
CLERK|Pegawai|klerk|Ask the clerk for help.|Minta bantuan pegawai itu.|
SALES|Penjualan|seyls|Our sales are higher this year.|Penjualan kami lebih tinggi tahun ini.|
WORK|Bekerja|werk|I work from Monday to Friday.|Aku bekerja dari Senin sampai Jumat.|💼
LEAVE|Cuti|liiv|I'm on leave next week.|Minggu depan aku cuti.|
VET|Dokter hewan|vet|The vet checked my cat.|Dokter hewan memeriksa kucingku.|
#2
DOCTOR|Dokter|dok-ter|The doctor said I need rest.|Dokter bilang aku perlu istirahat.|🧑‍⚕️
TEACHER|Guru|tii-cer|My teacher explains things clearly.|Guruku menjelaskan dengan jelas.|🧑‍🏫
FARMER|Petani|far-mer|The farmer grows rice.|Petani itu menanam padi.|🧑‍🌾
DRIVER|Sopir|drai-ver|The driver knows the way.|Sopir itu tahu jalannya.|
MEETING|Rapat|mii-ting|The meeting starts at ten.|Rapatnya mulai jam sepuluh.|
SALARY|Gaji|se-le-ri|Her salary is paid monthly.|Gajinya dibayar setiap bulan.|
MANAGER|Manajer|me-ne-jer|The manager approved my plan.|Manajer menyetujui rencanaku.|
ENGINEER|Insinyur|en-ji-nir|My brother is an engineer.|Kakakku seorang insinyur.|
LAWYER|Pengacara|lo-yer|You should talk to a lawyer.|Sebaiknya kamu bicara dengan pengacara.|
WAITER|Pelayan|wey-ter|The waiter brought our food.|Pelayan membawakan makanan kami.|
TAILOR|Penjahit|tey-ler|The tailor fixed my shirt.|Penjahit memperbaiki kemejaku.|
DENTIST|Dokter gigi|den-tist|I see my dentist twice a year.|Aku ke dokter gigi dua kali setahun.|
OFFICER|Petugas|o-fi-ser|Ask the officer for directions.|Tanya arah ke petugas itu.|
DEADLINE|Tenggat waktu|ded-lain|The deadline is on Friday.|Tenggatnya hari Jumat.|
PROJECT|Proyek|pro-jekt|We finished the project early.|Kami menyelesaikan proyek lebih awal.|
CAREER|Karier|ke-rir|She has a great career.|Dia punya karier yang hebat.|
WORKER|Pekerja|wer-ker|Each worker wears a helmet.|Setiap pekerja memakai helm.|👷
FACTORY|Pabrik|fek-to-ri|The factory makes shoes.|Pabrik itu membuat sepatu.|🏭
PROMOTED|Naik jabatan|pro-mou-ted|She was promoted last year.|Dia naik jabatan tahun lalu.|
MECHANIC|Montir|me-ke-nik|The mechanic fixed my car.|Montir memperbaiki mobilku.|🧑‍🔧
#3
INTERVIEW|Wawancara|in-ter-vyu|I have a job interview tomorrow.|Besok aku ada wawancara kerja.|
COLLEAGUE|Rekan kerja|ko-liig|My colleague helped me finish the report.|Rekan kerjaku membantuku menyelesaikan laporan.|
EXPERIENCE|Pengalaman|eks-pi-ri-ens|Do you have work experience?|Apakah kamu punya pengalaman kerja?|
JOURNALIST|Wartawan|jer-ne-list|The journalist asked many questions.|Wartawan itu bertanya banyak hal.|
ACCOUNTANT|Akuntan|e-kaun-tent|The accountant checks our finances.|Akuntan memeriksa keuangan kami.|
ARCHITECT|Arsitek|ar-ki-tekt|The architect designed this building.|Arsitek itu merancang gedung ini.|
FIREFIGHTER|Pemadam kebakaran|fai-er-fai-ter|The firefighter saved the cat.|Pemadam kebakaran menyelamatkan kucing itu.|🧑‍🚒
RESIGNATION|Pengunduran diri|re-zig-ney-syen|He sent his resignation letter.|Dia mengirim surat pengunduran diri.|
OVERTIME|Lembur|ou-ver-taim|I worked overtime yesterday.|Aku lembur kemarin.|
JOB VACANCY|Lowongan kerja|job vey-ken-si|There is a job vacancy at the bank.|Ada lowongan kerja di bank.|
BUSINESSMAN|Pengusaha|biz-nis-men|The businessman travels a lot.|Pengusaha itu sering bepergian.|
SECRETARY|Sekretaris|se-kre-te-ri|The secretary scheduled the meeting.|Sekretaris menjadwalkan rapat.|
ELECTRICIAN|Tukang listrik|i-lek-tri-syen|Call an electrician to fix the lights.|Panggil tukang listrik untuk memperbaiki lampu.|
RESPONSIBLE|Bertanggung jawab|ris-pon-si-bel|She is responsible for the budget.|Dia bertanggung jawab atas anggaran.|
APPLICATION|Lamaran|ep-li-key-syen|I sent my application online.|Aku mengirim lamaran secara daring.|
PROFESSION|Profesi|pro-fe-syen|Teaching is a noble profession.|Mengajar adalah profesi mulia.|
WORK FROM HOME|Kerja dari rumah|werk from houm|I work from home on Fridays.|Aku kerja dari rumah setiap Jumat.|
PHOTOGRAPHER|Fotografer|fe-to-gre-fer|The photographer took our wedding photos.|Fotografer itu memotret pernikahan kami.|
PERFORMANCE|Kinerja|per-for-mens|His performance improved this year.|Kinerjanya membaik tahun ini.|
SCIENTIST|Ilmuwan|sai-en-tist|The scientist works in a lab.|Ilmuwan itu bekerja di laboratorium.|
@perasaan|Perasaan|#D9487A
#1
HAPPY|Senang|he-pi|I'm happy to see you.|Aku senang bertemu denganmu.|😊
SAD|Sedih|sed|She looks sad today.|Dia terlihat sedih hari ini.|😢
ANGRY|Marah|eng-gri|Don't be angry with me.|Jangan marah padaku.|😠
TIRED|Lelah|tai-erd|I'm tired after work.|Aku lelah sepulang kerja.|😩
CALM|Tenang|kaam|Stay calm and breathe.|Tetap tenang dan bernapaslah.|😌
FEAR|Rasa takut|fiir|Fear makes us careful.|Rasa takut membuat kita hati-hati.|
LOVE|Cinta / sayang|lav|I love my family.|Aku sayang keluargaku.|❤️
HATE|Benci|heyt|I hate waiting in line.|Aku benci mengantre.|
PROUD|Bangga|praud|We are proud of you.|Kami bangga padamu.|
BORED|Bosan|bord|The kids are bored at home.|Anak-anak bosan di rumah.|🥱
SHY|Pemalu|syai|He is shy around new people.|Dia pemalu di depan orang baru.|
GLAD|Senang / lega|gled|I'm glad you came.|Aku senang kamu datang.|
UPSET|Kesal|ap-set|She was upset about the news.|Dia kesal mendengar berita itu.|
KIND|Baik hati|kaind|Thank you for being so kind.|Terima kasih sudah begitu baik.|
SORRY|Maaf / menyesal|so-ri|I'm sorry I'm late.|Maaf aku terlambat.|
MISS|Rindu|mis|I miss my hometown.|Aku rindu kampung halamanku.|
HOPE|Harapan|houp|Never lose hope.|Jangan pernah kehilangan harapan.|
CRY|Menangis|krai|The movie made me cry.|Film itu membuatku menangis.|
SMILE|Senyum|smail|Your smile is beautiful.|Senyummu indah.|😄
LAUGH|Tertawa|laaf|His jokes always make us laugh.|Leluconnya selalu membuat kami tertawa.|😂
#2
EXCITED|Bersemangat|ik-sai-ted|I'm excited about the trip.|Aku bersemangat soal perjalanan itu.|🤩
NERVOUS|Gugup|ner-ves|I feel nervous before exams.|Aku gugup sebelum ujian.|😬
LONELY|Kesepian|loun-li|He feels lonely in the new city.|Dia merasa kesepian di kota baru.|
SCARED|Takut|skeerd|My dog is scared of thunder.|Anjingku takut petir.|😨
WORRIED|Khawatir|wa-rid|Mom is worried about me.|Ibu khawatir padaku.|😟
JEALOUS|Cemburu|je-les|Don't be jealous of others.|Jangan cemburu pada orang lain.|
GRATEFUL|Bersyukur|greyt-ful|I'm grateful for your help.|Aku bersyukur atas bantuanmu.|🙏
CONFUSED|Bingung|ken-fyuuzd|I'm confused by these rules.|Aku bingung dengan aturan ini.|😕
RELAXED|Santai|ri-lekst|I feel relaxed at the beach.|Aku merasa santai di pantai.|
SHOCKED|Terkejut|syokt|We were shocked by the price.|Kami terkejut dengan harganya.|😲
HONEST|Jujur|o-nest|Please be honest with me.|Tolong jujur padaku.|
PATIENT|Sabar|pey-syent|Be patient, the bus is coming.|Sabar, busnya sedang datang.|
CHEERFUL|Ceria|ciir-ful|She is always cheerful.|Dia selalu ceria.|
ANXIOUS|Cemas|engk-syes|I'm anxious about the results.|Aku cemas soal hasilnya.|
FRIENDLY|Ramah|frend-li|The neighbors are very friendly.|Para tetangga sangat ramah.|
CURIOUS|Penasaran|kyu-ri-es|Cats are very curious.|Kucing sangat penasaran.|
STRESSED|Stres|strest|Work makes me stressed.|Pekerjaan membuatku stres.|
HOPEFUL|Penuh harapan|houp-ful|We are hopeful about the future.|Kami penuh harapan akan masa depan.|
ASHAMED|Malu karena salah|e-syeymd|He felt ashamed of his mistake.|Dia malu atas kesalahannya.|
FURIOUS|Sangat marah|fyu-ri-es|The coach was furious after the match.|Pelatih sangat marah setelah pertandingan.|
#3
SURPRISED|Kaget|ser-praizd|I was surprised by the party.|Aku kaget dengan pestanya.|
DISAPPOINTED|Kecewa|dis-e-poin-ted|I'm disappointed with the result.|Aku kecewa dengan hasilnya.|😞
EMBARRASSED|Malu|im-be-rest|I was embarrassed when I fell.|Aku malu saat terjatuh.|😳
FRUSTRATED|Frustrasi|fras-trey-ted|He is frustrated with the traffic.|Dia frustrasi dengan kemacetan.|
CONFIDENT|Percaya diri|kon-fi-dent|She feels confident on stage.|Dia merasa percaya diri di panggung.|
HEARTBROKEN|Patah hati|hart-brou-ken|He was heartbroken after the breakup.|Dia patah hati setelah putus.|💔
OVERWHELMED|Kewalahan|ou-ver-welmd|I feel overwhelmed by work.|Aku kewalahan dengan pekerjaan.|
ENTHUSIASTIC|Antusias|en-thu-zi-es-tik|The students are enthusiastic.|Para siswa antusias.|
HOMESICK|Rindu rumah|houm-sik|I get homesick when I travel.|Aku rindu rumah saat bepergian.|
TERRIFIED|Sangat ketakutan|te-ri-faid|She is terrified of spiders.|Dia sangat takut laba-laba.|
SATISFIED|Puas|se-tis-faid|Are you satisfied with the service?|Apakah kamu puas dengan pelayanannya?|
IMPATIENT|Tidak sabar|im-pey-syent|Don't be impatient, wait your turn.|Jangan tidak sabar, tunggu giliranmu.|
GOOD MOOD|Suasana hati baik|gud muud|I'm in a good mood today.|Suasana hatiku sedang baik hari ini.|
BAD MOOD|Suasana hati buruk|bed muud|Dad is in a bad mood.|Ayah sedang dalam suasana hati buruk.|
MOTIVATED|Termotivasi|mo-ti-vey-ted|I feel motivated to study.|Aku merasa termotivasi untuk belajar.|
APPRECIATE|Menghargai|e-prii-syi-eyt|I really appreciate your help.|Aku sangat menghargai bantuanmu.|
SYMPATHY|Simpati|sim-pe-thi|We feel sympathy for the victims.|Kami bersimpati kepada para korban.|
COMFORTABLE|Nyaman|kam-fer-te-bel|This sofa is very comfortable.|Sofa ini sangat nyaman.|
RELIEVED|Lega|ri-liivd|I'm relieved the exam is over.|Aku lega ujiannya sudah selesai.|
CHEER UP|Semangatlah|ciir ap|Cheer up, tomorrow will be better.|Semangat, besok akan lebih baik.|
@rumah|Rumah|#1F6FB2
#1
DOOR|Pintu|dor|Please close the door.|Tolong tutup pintunya.|🚪
BED|Tempat tidur|bed|My bed is very soft.|Tempat tidurku sangat empuk.|🛏️
SOFA|Sofa|sou-fa|The cat sleeps on the sofa.|Kucing tidur di sofa.|🛋️
LAMP|Lampu|lemp|Turn on the lamp, please.|Tolong nyalakan lampunya.|💡
ROOF|Atap|ruuf|The roof is leaking.|Atapnya bocor.|
WALL|Dinding|wol|Hang the picture on the wall.|Gantung fotonya di dinding.|
CHAIR|Kursi|ceer|Pull up a chair.|Ambil kursi.|🪑
TABLE|Meja|tey-bel|Dinner is on the table.|Makan malam ada di meja.|
SINK|Wastafel|singk|The sink is full of dishes.|Wastafel penuh piring kotor.|
FLOOR|Lantai|flor|The floor is wet.|Lantainya basah.|
TOWEL|Handuk|tau-el|Hand me a towel, please.|Tolong ambilkan handuk.|
SOAP|Sabun|soup|Wash your hands with soap.|Cuci tangan pakai sabun.|🧼
KEY|Kunci|kii|I lost my house key.|Aku kehilangan kunci rumah.|🔑
FAN|Kipas angin|fen|It's hot, turn on the fan.|Panas, nyalakan kipas anginnya.|
YARD|Halaman|yard|The kids play in the yard.|Anak-anak bermain di halaman.|
BROOM|Sapu|bruum|Sweep the floor with a broom.|Sapu lantainya.|🧹
BATH|Mandi berendam|baath|I take a warm bath at night.|Aku berendam air hangat di malam hari.|🛁
SHELF|Rak|syelf|Put the books on the shelf.|Taruh bukunya di rak.|
ROOM|Kamar / ruangan|ruum|My room is upstairs.|Kamarku di lantai atas.|
HOUSE|Rumah|haus|Their house is near the mosque.|Rumah mereka dekat masjid.|🏠
#2
BEDROOM|Kamar tidur|bed-ruum|The bedroom has a big window.|Kamar tidurnya punya jendela besar.|
WINDOW|Jendela|win-dou|Open the window for fresh air.|Buka jendela supaya udara segar masuk.|🪟
MIRROR|Cermin|mi-rer|She looks in the mirror.|Dia bercermin.|🪞
PILLOW|Bantal|pi-lou|I need a softer pillow.|Aku butuh bantal yang lebih empuk.|
BLANKET|Selimut|bleng-ket|It's cold, take a blanket.|Dingin, ambil selimut.|
CURTAIN|Gorden|ker-ten|Close the curtains at night.|Tutup gordennya di malam hari.|
GARDEN|Kebun|gar-den|Grandma grows flowers in the garden.|Nenek menanam bunga di kebun.|🌷
GARAGE|Garasi|ge-raaj|The car is in the garage.|Mobilnya ada di garasi.|
CARPET|Karpet|kar-pet|Don't spill juice on the carpet.|Jangan tumpahkan jus di karpet.|
BUCKET|Ember|ba-ket|Fill the bucket with water.|Isi ember dengan air.|🪣
DRAWER|Laci|dror|The scissors are in the drawer.|Guntingnya ada di laci.|
CEILING|Langit-langit|sii-ling|There is a lizard on the ceiling.|Ada cicak di langit-langit.|
TOILET|Toilet / WC|toi-let|Where is the toilet?|Di mana toiletnya?|🚽
SHOWER|Pancuran mandi|syau-er|I take a shower every morning.|Aku mandi pancuran setiap pagi.|🚿
NEIGHBOR|Tetangga|ney-ber|Our neighbor is a doctor.|Tetangga kami seorang dokter.|
BALCONY|Balkon|bel-ko-ni|We drink coffee on the balcony.|Kami minum kopi di balkon.|
LAUNDRY|Cucian|lon-dri|I do the laundry on Sunday.|Aku mencuci pakaian setiap Minggu.|
CUPBOARD|Lemari|ka-berd|The cups are in the cupboard.|Cangkirnya ada di lemari.|
HAMMER|Palu|he-mer|I need a hammer and nails.|Aku butuh palu dan paku.|🔨
DOORBELL|Bel pintu|dor-bel|The doorbell is ringing.|Bel pintu berbunyi.|🔔
#3
LIVING ROOM|Ruang keluarga|li-ving ruum|We watch TV in the living room.|Kami menonton TV di ruang keluarga.|
BATHROOM|Kamar mandi|baath-ruum|The bathroom is next to the kitchen.|Kamar mandi ada di sebelah dapur.|
WASHING MACHINE|Mesin cuci|wo-sying me-syiin|The washing machine is broken.|Mesin cucinya rusak.|
AIR CONDITIONER|Pendingin ruangan|eer ken-di-sye-ner|Turn off the air conditioner when you leave.|Matikan AC saat kamu pergi.|
VACUUM CLEANER|Penyedot debu|ve-kyuum klii-ner|Use the vacuum cleaner on the carpet.|Pakai penyedot debu di karpet.|
FURNITURE|Perabot|fer-ni-cer|We bought new furniture.|Kami membeli perabot baru.|
WARDROBE|Lemari pakaian|word-roub|My clothes are in the wardrobe.|Pakaianku ada di lemari pakaian.|
STAIRCASE|Tangga|steer-keys|The staircase is made of wood.|Tangga itu terbuat dari kayu.|
LIGHT BULB|Bola lampu|lait balb|Change the light bulb in the kitchen.|Ganti bola lampu di dapur.|
DINING ROOM|Ruang makan|dai-ning ruum|We eat together in the dining room.|Kami makan bersama di ruang makan.|
HOUSEWORK|Pekerjaan rumah tangga|haus-werk|We share the housework.|Kami berbagi pekerjaan rumah tangga.|
MOSQUITO NET|Kelambu|mos-kii-to net|Sleep under a mosquito net.|Tidurlah di dalam kelambu.|
APARTMENT|Apartemen|e-part-ment|They rent a small apartment.|Mereka menyewa apartemen kecil.|
ELECTRICITY|Listrik|i-lek-tri-si-ti|The electricity went out last night.|Listrik padam tadi malam.|
LANDLORD|Pemilik rumah sewa|lend-lord|The landlord fixed the roof.|Pemilik rumah memperbaiki atap.|
RUBBISH BIN|Tempat sampah|ra-bisy bin|Put the plastic in the rubbish bin.|Masukkan plastiknya ke tempat sampah.|
EXTENSION CORD|Kabel sambungan|eks-ten-syen kord|Plug the TV into the extension cord.|Colokkan TV ke kabel sambungan.|
BOOKSHELF|Rak buku|buk-syelf|The bookshelf is full.|Rak bukunya penuh.|
BACKYARD|Halaman belakang|bek-yard|We have a mango tree in the backyard.|Kami punya pohon mangga di halaman belakang.|
FRONT DOOR|Pintu depan|frant dor|Someone is at the front door.|Ada orang di pintu depan.|
@alam|Alam|#2E8B57
#1
TREE|Pohon|trii|This tree is very old.|Pohon ini sangat tua.|🌳
SEA|Laut|sii|The sea is calm today.|Laut tenang hari ini.|🌊
LAKE|Danau|leyk|We swam in the lake.|Kami berenang di danau.|
SAND|Pasir|send|The sand is hot.|Pasirnya panas.|
ROCK|Batu|rok|Sit on that big rock.|Duduklah di batu besar itu.|🪨
LEAF|Daun|liif|A leaf fell from the tree.|Sehelai daun jatuh dari pohon.|🍃
BIRD|Burung|berd|A bird is singing outside.|Seekor burung bernyanyi di luar.|🐦
FROG|Katak|frog|The frog jumps into the pond.|Katak melompat ke kolam.|🐸
DUCK|Bebek|dak|The ducks swim in the pond.|Bebek-bebek berenang di kolam.|🦆
COW|Sapi|kau|The cow eats grass.|Sapi makan rumput.|🐄
GOAT|Kambing|gout|The goat is on the hill.|Kambing itu ada di bukit.|🐐
HILL|Bukit|hil|Our village is behind the hill.|Desa kami di balik bukit.|⛰️
RIVER|Sungai|ri-ver|The river is very clean.|Sungainya sangat bersih.|🏞️
BEACH|Pantai|biic|Let's go to the beach.|Ayo ke pantai.|🏖️
GRASS|Rumput|graas|Don't walk on the grass.|Jangan berjalan di atas rumput.|🌿
SEED|Benih|siid|Plant the seed in the soil.|Tanam benihnya di tanah.|🌱
SOIL|Tanah|soil|This soil is good for rice.|Tanah ini bagus untuk padi.|
CAVE|Gua|keyv|Bats live in the cave.|Kelelawar hidup di gua.|
WAVE|Ombak|weyv|The waves are big today.|Ombaknya besar hari ini.|
BEE|Lebah|bii|A bee is on the flower.|Seekor lebah hinggap di bunga.|🐝
#2
FOREST|Hutan|fo-rest|Tigers live in the forest.|Harimau hidup di hutan.|🌲
MOUNTAIN|Gunung|maun-ten|We climbed the mountain.|Kami mendaki gunung.|🏔️
FLOWER|Bunga|flau-er|This flower smells nice.|Bunga ini harum.|🌸
VOLCANO|Gunung berapi|vol-key-no|Indonesia has many volcanoes.|Indonesia punya banyak gunung berapi.|🌋
DESERT|Gurun|de-zert|It rarely rains in the desert.|Jarang hujan di gurun.|🏜️
MONKEY|Monyet|mang-ki|The monkey stole my banana.|Monyet itu mencuri pisangku.|🐒
ELEPHANT|Gajah|e-le-fent|Elephants have big ears.|Gajah punya telinga besar.|🐘
TURTLE|Penyu / kura-kura|ter-tel|The turtle lays eggs on the beach.|Penyu bertelur di pantai.|🐢
RABBIT|Kelinci|re-bit|The rabbit eats carrots.|Kelinci makan wortel.|🐇
SPIDER|Laba-laba|spai-der|A spider made a web.|Laba-laba membuat sarang.|🕷️
DOLPHIN|Lumba-lumba|dol-fin|Dolphins are smart animals.|Lumba-lumba adalah hewan cerdas.|🐬
PARROT|Burung beo|pe-ret|The parrot can say hello.|Burung beo itu bisa bilang halo.|🦜
JUNGLE|Rimba|jang-gel|Orangutans live in the jungle.|Orang utan hidup di rimba.|
VALLEY|Lembah|ve-li|The valley is green and quiet.|Lembah itu hijau dan tenang.|
SQUIRREL|Tupai|skwi-rel|A squirrel climbed the coconut tree.|Seekor tupai memanjat pohon kelapa.|🐿️
BAMBOO|Bambu|bem-buu|Pandas eat bamboo.|Panda makan bambu.|🎋
NATURE|Alam|ney-cer|I love walking in nature.|Aku suka berjalan-jalan di alam.|
STREAM|Sungai kecil|striim|We washed our feet in the stream.|Kami mencuci kaki di sungai kecil.|
INSECT|Serangga|in-sekt|Ants are small insects.|Semut adalah serangga kecil.|🐜
PLANET|Planet|ple-net|Earth is our planet.|Bumi adalah planet kita.|🪐
#3
WATERFALL|Air terjun|wo-ter-fol|The waterfall is behind the village.|Air terjun itu ada di belakang desa.|
BUTTERFLY|Kupu-kupu|ba-ter-flai|A butterfly landed on my hand.|Seekor kupu-kupu hinggap di tanganku.|🦋
CROCODILE|Buaya|kro-ko-dail|Don't swim there, there are crocodiles.|Jangan berenang di sana, ada buaya.|🐊
ENVIRONMENT|Lingkungan|en-vai-ron-ment|We must protect the environment.|Kita harus menjaga lingkungan.|
RAINFOREST|Hutan hujan|reyn-fo-rest|Kalimantan has a huge rainforest.|Kalimantan punya hutan hujan yang luas.|
EARTHQUAKE|Gempa bumi|erth-kweyk|The earthquake woke us up.|Gempa bumi membangunkan kami.|
CORAL REEF|Terumbu karang|ko-rel riif|The coral reef is full of fish.|Terumbu karang itu penuh ikan.|🪸
WILDLIFE|Satwa liar|waild-laif|The park protects wildlife.|Taman itu melindungi satwa liar.|
JELLYFISH|Ubur-ubur|je-li-fisy|Watch out for jellyfish!|Awas ubur-ubur!|🪼
POLLUTION|Polusi|po-luu-syen|Air pollution is bad in big cities.|Polusi udara buruk di kota besar.|
ORANGUTAN|Orang utan|o-reng-u-ten|The orangutan is native to Borneo.|Orang utan adalah hewan asli Kalimantan.|🦧
SUNFLOWER|Bunga matahari|san-flau-er|The sunflower faces the sun.|Bunga matahari menghadap matahari.|🌻
GRASSHOPPER|Belalang|graas-ho-per|A grasshopper jumped on the leaf.|Seekor belalang melompat ke daun.|🦗
MANGROVE FOREST|Hutan bakau|men-grouv fo-rest|Mangrove forests protect the coast.|Hutan bakau melindungi pantai.|
CLIMATE CHANGE|Perubahan iklim|klai-met ceynj|Climate change affects farmers.|Perubahan iklim memengaruhi petani.|
SEASHELL|Kerang|sii-syel|I found a seashell on the beach.|Aku menemukan kerang di pantai.|🐚
HIKING TRAIL|Jalur pendakian|hai-king treyl|The hiking trail is steep.|Jalur pendakiannya curam.|
RECYCLING|Daur ulang|ri-sai-kling|Recycling helps reduce waste.|Daur ulang membantu mengurangi sampah.|♻️
KOMODO DRAGON|Komodo|ko-mou-do dre-gen|The Komodo dragon lives in East Nusa Tenggara.|Komodo hidup di Nusa Tenggara Timur.|🦎
SHOOTING STAR|Bintang jatuh|syuu-ting star|Make a wish on a shooting star.|Buat permohonan saat ada bintang jatuh.|🌠
@kesehatan|Kesehatan|#E5484D
#1
SICK|Sakit|sik|I feel sick today.|Aku merasa sakit hari ini.|🤒
PAIN|Nyeri|peyn|I have pain in my back.|Punggungku nyeri.|
COUGH|Batuk|kof|He has a bad cough.|Batuknya parah.|
FLU|Flu|fluu|I caught the flu.|Aku terkena flu.|
PILL|Pil|pil|Take one pill after meals.|Minum satu pil setelah makan.|💊
BLOOD|Darah|blad|They checked my blood.|Mereka memeriksa darahku.|🩸
HEART|Jantung|hart|Exercise is good for your heart.|Olahraga bagus untuk jantung.|🫀
HEAD|Kepala|hed|My head hurts.|Kepalaku sakit.|
HAND|Tangan|hend|Wash your hands often.|Sering-seringlah cuci tangan.|✋
FOOT|Telapak kaki|fut|My foot is swollen.|Kakiku bengkak.|🦶
TEETH|Gigi|tiith|Brush your teeth twice a day.|Sikat gigimu dua kali sehari.|🦷
EYE|Mata|ai|Something is in my eye.|Ada sesuatu di mataku.|👁️
EAR|Telinga|iir|My ear hurts.|Telingaku sakit.|👂
NOSE|Hidung|nouz|My nose is runny.|Hidungku meler.|👃
REST|Istirahat|rest|You need more rest.|Kamu perlu lebih banyak istirahat.|
SLEEP|Tidur|sliip|Sleep eight hours a night.|Tidurlah delapan jam semalam.|😴
DRINK|Minum|dringk|Drink more water.|Minum lebih banyak air.|
FEVER|Demam|fii-ver|The baby has a fever.|Bayinya demam.|
SKIN|Kulit|skin|Use sunscreen to protect your skin.|Pakai tabir surya untuk melindungi kulitmu.|
BONE|Tulang|boun|Milk makes your bones strong.|Susu membuat tulangmu kuat.|🦴
#2
HOSPITAL|Rumah sakit|hos-pi-tel|She works at the hospital.|Dia bekerja di rumah sakit.|🏥
MEDICINE|Obat|me-di-sin|Take this medicine twice a day.|Minum obat ini dua kali sehari.|
HEALTHY|Sehat|hel-thi|Eat healthy food.|Makanlah makanan sehat.|
CLINIC|Klinik|kli-nik|The clinic opens at eight.|Kliniknya buka jam delapan.|
INJURY|Cedera|in-je-ri|He has a knee injury.|Dia cedera lutut.|
STOMACH|Perut / lambung|sta-mek|My stomach hurts.|Perutku sakit.|
SNEEZE|Bersin|sniiz|Cover your mouth when you sneeze.|Tutup mulutmu saat bersin.|🤧
VITAMIN|Vitamin|vai-te-min|Oranges have vitamin C.|Jeruk mengandung vitamin C.|
BANDAGE|Perban|ben-dij|Put a bandage on the wound.|Pasang perban di lukanya.|🩹
ALLERGY|Alergi|e-ler-ji|I have a peanut allergy.|Aku alergi kacang.|
SHOULDER|Bahu|syoul-der|My shoulder is sore.|Bahuku pegal.|
FINGER|Jari|fing-ger|I cut my finger.|Jariku teriris.|
THROAT|Tenggorokan|throut|My throat feels dry.|Tenggorokanku terasa kering.|
TABLET|Tablet obat|teb-let|Take two tablets with water.|Minum dua tablet dengan air.|
WEIGHT|Berat badan|weyt|Check your weight every week.|Cek berat badanmu setiap minggu.|
HEADACHE|Sakit kepala|hed-eyk|I have a headache.|Aku sakit kepala.|
PHARMACY|Apotek|far-ma-si|Buy the medicine at the pharmacy.|Beli obatnya di apotek.|
SURGERY|Operasi|ser-je-ri|He needs surgery on his knee.|Dia perlu operasi lutut.|
BREATHE|Bernapas|briith|Breathe in slowly.|Tarik napas perlahan.|
RECOVER|Pulih|ri-ka-ver|I hope you recover soon.|Semoga kamu cepat pulih.|
#3
AMBULANCE|Ambulans|em-byu-lens|Call an ambulance now!|Panggil ambulans sekarang!|🚑
TOOTHBRUSH|Sikat gigi|tuuth-brasy|I need a new toothbrush.|Aku butuh sikat gigi baru.|🪥
PRESCRIPTION|Resep dokter|pris-krip-syen|You need a prescription for this medicine.|Kamu perlu resep dokter untuk obat ini.|
TEMPERATURE|Suhu|tem-pre-cer|Let me check your temperature.|Biar aku cek suhu tubuhmu.|🌡️
APPOINTMENT|Janji temu|e-point-ment|I have a doctor's appointment at ten.|Aku ada janji dengan dokter jam sepuluh.|
STOMACHACHE|Sakit perut|sta-mek-eyk|I have a stomachache.|Aku sakit perut.|
SORE THROAT|Sakit tenggorokan|sor throut|Drink warm water for a sore throat.|Minum air hangat untuk sakit tenggorokan.|
BLOOD PRESSURE|Tekanan darah|blad pre-syer|Grandpa checks his blood pressure.|Kakek memeriksa tekanan darahnya.|
EMERGENCY|Darurat|i-mer-jen-si|In an emergency, call 112.|Dalam keadaan darurat, telepon 112.|
VACCINATION|Vaksinasi|vek-si-ney-syen|The vaccination is free.|Vaksinasinya gratis.|💉
SYMPTOMS|Gejala|simp-tems|What are your symptoms?|Apa saja gejalamu?|
FIRST AID|Pertolongan pertama|ferst eyd|Every office needs a first aid kit.|Setiap kantor perlu kotak pertolongan pertama.|
WHEELCHAIR|Kursi roda|wiil-ceer|He uses a wheelchair.|Dia memakai kursi roda.|🦽
NUTRITION|Gizi|nyu-tri-syen|Good nutrition helps children grow.|Gizi yang baik membantu anak tumbuh.|
THERMOMETER|Termometer|ther-mo-mi-ter|Put the thermometer under your arm.|Taruh termometer di bawah ketiak.|
INFECTION|Infeksi|in-fek-syen|Keep the wound clean to avoid infection.|Jaga luka tetap bersih agar tidak infeksi.|
HEALTH INSURANCE|Asuransi kesehatan|helth in-syu-rens|Health insurance covers hospital costs.|Asuransi kesehatan menanggung biaya rumah sakit.|
CHECK UP|Pemeriksaan kesehatan|cek ap|I go for a check up every year.|Aku periksa kesehatan setiap tahun.|
PAINKILLER|Obat pereda nyeri|peyn-ki-ler|Take a painkiller for the headache.|Minum obat pereda nyeri untuk sakit kepala.|
STETHOSCOPE|Stetoskop|ste-the-skoup|The doctor uses a stethoscope.|Dokter memakai stetoskop.|🩺
@belanja|Belanja|#C2410C
#1
SHOP|Toko|syop|The shop opens at nine.|Tokonya buka jam sembilan.|🏪
BUY|Membeli|bai|I want to buy a new phone.|Aku ingin membeli ponsel baru.|
SELL|Menjual|sel|They sell fresh fruit.|Mereka menjual buah segar.|
PAY|Membayar|pey|Can I pay by card?|Bisakah aku bayar pakai kartu?|
CASH|Uang tunai|kesy|I only have cash.|Aku cuma punya uang tunai.|💵
COIN|Koin|koin|I need a coin for the machine.|Aku butuh koin untuk mesin itu.|🪙
SALE|Obral / diskon|seyl|Shoes are on sale today.|Sepatu sedang diskon hari ini.|🏷️
SHOES|Sepatu|syuuz|These shoes are comfortable.|Sepatu ini nyaman.|👟
SHIRT|Kemeja|syert|I bought a white shirt.|Aku membeli kemeja putih.|👕
DRESS|Gaun|dres|She wears a red dress.|Dia memakai gaun merah.|👗
HAT|Topi|het|This hat is too small.|Topi ini terlalu kecil.|🧢
SIZE|Ukuran|saiz|What size do you wear?|Kamu pakai ukuran berapa?|
PRICE|Harga|prais|The price is too high.|Harganya terlalu mahal.|
CHEAP|Murah|ciip|This market is cheap.|Pasar ini murah.|
FREE|Gratis|frii|The second one is free.|Yang kedua gratis.|🆓
CART|Troli belanja|kart|Push the cart, please.|Tolong dorong trolinya.|🛒
GIFT|Hadiah|gift|This is a gift for you.|Ini hadiah untukmu.|🎁
BILL|Tagihan|bil|Can I have the bill?|Boleh minta tagihannya?|
RING|Cincin|ring|She bought a gold ring.|Dia membeli cincin emas.|💍
SOCKS|Kaus kaki|soks|I need new socks.|Aku butuh kaus kaki baru.|🧦
#2
MARKET|Pasar|mar-ket|I go to the market every Sunday.|Aku ke pasar setiap Minggu.|
WALLET|Dompet|wo-let|I left my wallet at home.|Dompetku tertinggal di rumah.|👛
CASHIER|Kasir|ke-syiir|Pay at the cashier.|Bayar di kasir.|
CUSTOMER|Pelanggan|kas-te-mer|The customer is always right.|Pelanggan selalu benar.|
DISCOUNT|Potongan harga|dis-kaunt|Is there a discount for students?|Ada potongan harga untuk pelajar?|
RECEIPT|Struk|ri-siit|Keep your receipt.|Simpan struknya.|🧾
BARGAIN|Menawar|bar-gen|You can bargain at the market.|Kamu bisa menawar di pasar.|
JACKET|Jaket|je-ket|This jacket is warm.|Jaket ini hangat.|🧥
TROUSERS|Celana panjang|trau-zers|These trousers are too long.|Celana ini terlalu panjang.|👖
SANDALS|Sandal|sen-dels|I wear sandals at home.|Aku memakai sandal di rumah.|🩴
REFUND|Pengembalian uang|rii-fand|Can I get a refund?|Bisakah uangku dikembalikan?|
ONLINE|Daring|on-lain|I often shop online.|Aku sering belanja daring.|
COUNTER|Loket|kaun-ter|Please wait at the counter.|Silakan tunggu di loket.|
SHOPPING|Berbelanja|syo-ping|Let's go shopping this weekend.|Ayo belanja akhir pekan ini.|🛍️
PAYMENT|Pembayaran|pey-ment|Payment can be made by transfer.|Pembayaran bisa lewat transfer.|
QUALITY|Kualitas|kwo-li-ti|This bag has good quality.|Tas ini kualitasnya bagus.|
NECKLACE|Kalung|nek-les|Her necklace is beautiful.|Kalungnya indah.|📿
CHANGE|Uang kembalian|ceynj|Here is your change.|Ini kembalianmu.|
BASKET|Keranjang|bas-ket|Put the vegetables in the basket.|Taruh sayurannya di keranjang.|🧺
PRODUCT|Produk|pro-dakt|This product is made in Indonesia.|Produk ini buatan Indonesia.|
#3
EXPENSIVE|Mahal|iks-pen-siv|This watch is too expensive.|Jam tangan ini terlalu mahal.|
SUPERMARKET|Pasar swalayan|suu-per-mar-ket|The supermarket is open until ten.|Pasar swalayan buka sampai jam sepuluh.|
CREDIT CARD|Kartu kredit|kre-dit kard|Can I pay with a credit card?|Bisakah aku bayar dengan kartu kredit?|💳
SHOPPING MALL|Pusat perbelanjaan|syo-ping mol|The shopping mall is crowded on weekends.|Mal ramai di akhir pekan.|
FITTING ROOM|Kamar pas|fi-ting ruum|You can try it in the fitting room.|Kamu bisa mencobanya di kamar pas.|
ACCESSORIES|Aksesori|ek-se-se-ris|This shop sells phone accessories.|Toko ini menjual aksesori ponsel.|
SECOND HAND|Barang bekas|se-kend hend|I bought a second hand bike.|Aku membeli sepeda bekas.|
WARRANTY|Garansi|wo-ren-ti|The TV has a one year warranty.|TV-nya bergaransi satu tahun.|
DELIVERY|Pengiriman|di-li-ve-ri|Delivery is free today.|Pengiriman gratis hari ini.|🚚
OUT OF STOCK|Stok habis|aut ov stok|Sorry, this item is out of stock.|Maaf, barang ini sedang habis.|
SHOPPING LIST|Daftar belanja|syo-ping list|Don't forget the shopping list.|Jangan lupa daftar belanjanya.|📝
PRICE TAG|Label harga|prais teg|Check the price tag first.|Cek label harganya dulu.|
DEPARTMENT STORE|Toserba|di-part-ment stor|She works at a department store.|Dia bekerja di toserba.|
CONVENIENCE STORE|Minimarket|ken-vii-ni-ens stor|There is a convenience store on every corner.|Ada minimarket di setiap sudut.|
INSTALLMENT|Cicilan|in-stol-ment|I pay for the laptop in installments.|Aku membayar laptop itu dengan cicilan.|
EXCHANGE|Menukar|iks-ceynj|Can I exchange this shirt?|Bisakah aku menukar kemeja ini?|
BUY ONE GET ONE|Beli satu gratis satu|bai wan get wan|Today is buy one get one.|Hari ini beli satu gratis satu.|
TRADITIONAL MARKET|Pasar tradisional|tre-di-sye-nel mar-ket|Prices are lower at the traditional market.|Harga lebih murah di pasar tradisional.|
SHOPKEEPER|Pemilik toko|syop-kii-per|The shopkeeper gave me a discount.|Pemilik toko memberiku potongan harga.|
MEMBERSHIP CARD|Kartu anggota|mem-ber-syip kard|Show your membership card for points.|Tunjukkan kartu anggotamu untuk poin.|
@sekolah|Sekolah & Kantor|#B88A00
#1
BOOK|Buku|buk|I read a book every week.|Aku membaca buku setiap minggu.|📖
PEN|Pulpen|pen|Can I borrow your pen?|Boleh pinjam pulpenmu?|🖊️
DESK|Meja kerja|desk|My desk is near the window.|Mejaku dekat jendela.|
TEST|Ujian|test|We have a test tomorrow.|Kami ada ujian besok.|
CLASS|Kelas|klaas|Class starts at seven.|Kelas dimulai jam tujuh.|
FILE|Berkas|fail|Save the file before you close it.|Simpan berkasnya sebelum ditutup.|📁
NOTE|Catatan|nout|I wrote a note for you.|Aku menulis catatan untukmu.|🗒️
RULER|Penggaris|ruu-ler|Draw a line with a ruler.|Gambar garis dengan penggaris.|📏
GLUE|Lem|gluu|Use glue to stick the paper.|Pakai lem untuk menempel kertasnya.|
PAPER|Kertas|pey-per|I need more paper.|Aku butuh kertas lagi.|📄
BOARD|Papan|bord|The teacher writes on the board.|Guru menulis di papan.|
MATH|Matematika|meth|Math is my favorite subject.|Matematika adalah pelajaran favoritku.|➗
READ|Membaca|riid|I like to read at night.|Aku suka membaca di malam hari.|
WRITE|Menulis|rait|Write your name here.|Tulis namamu di sini.|✍️
LEARN|Belajar|lern|We learn English every day.|Kami belajar bahasa Inggris setiap hari.|
EMAIL|Surel|ii-meyl|Send me an email.|Kirimi aku surel.|📧
PRINT|Mencetak|print|Please print this page.|Tolong cetak halaman ini.|🖨️
STAMP|Stempel / perangko|stemp|The letter needs a stamp.|Suratnya perlu perangko.|
BREAK|Istirahat|breyk|Let's take a short break.|Ayo istirahat sebentar.|
GRADE|Nilai|greyd|She got a good grade.|Dia dapat nilai bagus.|
#2
OFFICE|Kantor|o-fis|Our office is on the fifth floor.|Kantor kami di lantai lima.|🏢
STUDENT|Siswa|stuu-dent|Every student needs a uniform.|Setiap siswa perlu seragam.|
LIBRARY|Perpustakaan|lai-bre-ri|I study in the library.|Aku belajar di perpustakaan.|📚
PENCIL|Pensil|pen-sel|Write with a pencil first.|Tulis pakai pensil dulu.|✏️
ERASER|Penghapus|i-rey-ser|Can I borrow your eraser?|Boleh pinjam penghapusmu?|
HOMEWORK|Pekerjaan rumah|houm-werk|I finished my homework.|Aku sudah menyelesaikan PR-ku.|
LESSON|Pelajaran|le-sen|Today's lesson is about history.|Pelajaran hari ini tentang sejarah.|
SCIENCE|Sains|sai-ens|Science class is fun.|Pelajaran sains itu seru.|🔬
HISTORY|Sejarah|his-to-ri|I love history books.|Aku suka buku sejarah.|
REPORT|Laporan|ri-port|Send the report by Monday.|Kirim laporannya paling lambat Senin.|
COMPUTER|Komputer|kom-pyuu-ter|My computer is very slow.|Komputerku sangat lambat.|🖥️
LAPTOP|Laptop|lep-top|I bring my laptop to the office.|Aku membawa laptop ke kantor.|💻
PRINTER|Printer|prin-ter|The printer is out of ink.|Tinta printernya habis.|
STAPLER|Stapler|stey-pler|Pass me the stapler.|Tolong ambilkan stapler.|
SCHEDULE|Jadwal|ske-juul|Check the schedule on the wall.|Cek jadwalnya di dinding.|
UNIFORM|Seragam|yuu-ni-form|Wear your uniform on Monday.|Pakai seragammu hari Senin.|
EXAMPLE|Contoh|ig-zam-pel|Give me an example.|Beri aku contoh.|
CAMPUS|Kampus|kem-pes|The campus is very green.|Kampusnya sangat hijau.|
ANSWER|Jawaban|an-ser|Write your answer clearly.|Tulis jawabanmu dengan jelas.|
QUESTION|Pertanyaan|kwes-cen|Do you have a question?|Ada pertanyaan?|❓
#3
CLASSROOM|Ruang kelas|klaas-ruum|The classroom is clean and bright.|Ruang kelasnya bersih dan terang.|
DICTIONARY|Kamus|dik-sye-ne-ri|Look it up in the dictionary.|Cari di kamus.|
SCHOLARSHIP|Beasiswa|sko-ler-syip|She won a scholarship to Japan.|Dia mendapat beasiswa ke Jepang.|
UNIVERSITY|Universitas|yuu-ni-ver-si-ti|My brother studies at university.|Kakakku kuliah di universitas.|🎓
GRADUATION|Wisuda|gre-ju-ey-syen|Graduation is next month.|Wisudanya bulan depan.|
PRESENTATION|Presentasi|pre-zen-tey-syen|I'm nervous about my presentation.|Aku gugup soal presentasiku.|
GEOGRAPHY|Geografi|ji-o-gre-fi|We study maps in geography.|Kami mempelajari peta di pelajaran geografi.|🌍
PRINCIPAL|Kepala sekolah|prin-si-pel|The principal gave a speech.|Kepala sekolah berpidato.|
CALCULATOR|Kalkulator|kel-kyu-ley-ter|You can use a calculator.|Kamu boleh pakai kalkulator.|🧮
NOTEBOOK|Buku catatan|nout-buk|Write it in your notebook.|Tulis di buku catatanmu.|📓
DOCUMENT|Dokumen|do-kyu-ment|Sign this document, please.|Tolong tanda tangani dokumen ini.|
SPREADSHEET|Lembar kerja|spred-syiit|I keep the data in a spreadsheet.|Aku menyimpan datanya di lembar kerja.|
SIGNATURE|Tanda tangan|sig-ne-cer|Your signature is needed here.|Tanda tanganmu diperlukan di sini.|
WHITEBOARD|Papan tulis putih|wait-bord|Write the plan on the whiteboard.|Tulis rencananya di papan tulis.|
TEXTBOOK|Buku pelajaran|tekst-buk|Open your textbook to page ten.|Buka buku pelajaranmu halaman sepuluh.|
ASSIGNMENT|Tugas|e-sain-ment|The assignment is due on Friday.|Tugasnya dikumpulkan hari Jumat.|
PAPER CLIP|Penjepit kertas|pey-per klip|Hold the pages with a paper clip.|Jepit halamannya dengan penjepit kertas.|📎
BUSINESS CARD|Kartu nama|biz-nis kard|Here is my business card.|Ini kartu namaku.|
PHOTOCOPY|Fotokopi|fou-tou-ko-pi|Make a photocopy of your ID.|Buat fotokopi kartu identitasmu.|
HIGHLIGHTER|Stabilo|hai-lai-ter|Mark the key points with a highlighter.|Tandai poin penting dengan stabilo.|🖍️
@olahraga|Olahraga & Hobi|#0E7C86
#1
BALL|Bola|bol|Kick the ball!|Tendang bolanya!|⚽
RUN|Berlari|ran|I run every morning.|Aku berlari setiap pagi.|🏃
SWIM|Berenang|swim|Can you swim?|Kamu bisa berenang?|🏊
GAME|Permainan|geym|Let's play a game.|Ayo main sebuah permainan.|🎮
GOAL|Gol|goul|What a great goal!|Gol yang hebat!|🥅
JUMP|Melompat|jamp|How high can you jump?|Seberapa tinggi kamu bisa melompat?|
DANCE|Menari|dens|She loves to dance.|Dia suka menari.|💃
SING|Bernyanyi|sing|We sing together at karaoke.|Kami bernyanyi bersama di karaoke.|🎤
DRAW|Menggambar|dro|My son likes to draw animals.|Anakku suka menggambar hewan.|🎨
CHESS|Catur|ces|Grandpa taught me chess.|Kakek mengajariku catur.|♟️
YOGA|Yoga|yo-ga|I do yoga on weekends.|Aku beryoga di akhir pekan.|🧘
WIN|Menang|win|Our team will win!|Tim kami akan menang!|🏆
LOSE|Kalah|luuz|It's okay to lose sometimes.|Tidak apa-apa kalah sesekali.|
NET|Jaring|net|The ball hit the net.|Bolanya mengenai jaring.|
SCORE|Skor|skor|What's the score now?|Berapa skornya sekarang?|
COACH|Pelatih|kouc|The coach is very strict.|Pelatihnya sangat tegas.|
MATCH|Pertandingan|mec|The match starts at eight.|Pertandingan mulai jam delapan.|
SONG|Lagu|song|This song is very popular.|Lagu ini sangat populer.|🎵
FILM|Film|film|Let's watch a film tonight.|Ayo nonton film malam ini.|🎬
KITE|Layang-layang|kait|The kids fly a kite.|Anak-anak menerbangkan layang-layang.|🪁
#2
FOOTBALL|Sepak bola|fut-bol|Football is popular in Indonesia.|Sepak bola populer di Indonesia.|⚽
TENNIS|Tenis|te-nis|We play tennis on Saturday.|Kami main tenis hari Sabtu.|🎾
CYCLING|Bersepeda|sai-kling|Cycling is good exercise.|Bersepeda adalah olahraga yang bagus.|🚴
EXERCISE|Olahraga / latihan|ek-ser-saiz|Exercise every day for 30 minutes.|Berolahragalah 30 menit setiap hari.|
PLAYER|Pemain|pley-er|He is the best player on the team.|Dia pemain terbaik di tim.|
STADIUM|Stadion|stey-di-em|The stadium is full.|Stadionnya penuh.|🏟️
GUITAR|Gitar|gi-tar|I'm learning to play guitar.|Aku sedang belajar main gitar.|🎸
PAINTING|Melukis|peyn-ting|Painting helps me relax.|Melukis membantuku bersantai.|🖼️
CAMPING|Berkemah|kem-ping|We go camping in the mountains.|Kami berkemah di pegunungan.|🏕️
FISHING|Memancing|fi-sying|Dad goes fishing every Sunday.|Ayah memancing setiap Minggu.|🎣
COOKING|Memasak|ku-king|Cooking is my hobby.|Memasak adalah hobiku.|🍳
TROPHY|Piala|trou-fi|Our team won the trophy.|Tim kami memenangkan piala.|🏆
BOXING|Tinju|bok-sing|Boxing needs a lot of energy.|Tinju butuh banyak tenaga.|🥊
RACKET|Raket|re-ket|My badminton racket is broken.|Raket bulu tangkisku patah.|🏸
REFEREE|Wasit|re-fe-rii|The referee blew the whistle.|Wasit meniup peluit.|
PUZZLE|Teka-teki|pa-zel|I solve a puzzle every day.|Aku menyelesaikan teka-teki setiap hari.|🧩
CONCERT|Konser|kon-sert|The concert was amazing.|Konsernya luar biasa.|🎶
HIKING|Mendaki|hai-king|Hiking in the morning is refreshing.|Mendaki di pagi hari itu menyegarkan.|🥾
KARATE|Karate|ke-ra-ti|My daughter practices karate.|Putriku berlatih karate.|🥋
SKATING|Berseluncur|skey-ting|Skating is harder than it looks.|Berseluncur lebih sulit dari kelihatannya.|⛸️
#3
BADMINTON|Bulu tangkis|bed-min-ten|Indonesia is famous for badminton.|Indonesia terkenal dengan bulu tangkis.|🏸
BASKETBALL|Bola basket|bas-ket-bol|He is tall, good for basketball.|Dia tinggi, cocok untuk bola basket.|🏀
VOLLEYBALL|Bola voli|vo-li-bol|We play volleyball on the beach.|Kami main voli di pantai.|🏐
CHAMPION|Juara|cem-pi-en|She is the national champion.|Dia juara nasional.|🥇
TOURNAMENT|Turnamen|tur-ne-ment|The tournament lasts one week.|Turnamen berlangsung satu minggu.|
SWIMMING POOL|Kolam renang|swi-ming puul|The swimming pool is open today.|Kolam renangnya buka hari ini.|
GARDENING|Berkebun|gar-de-ning|Gardening is a relaxing hobby.|Berkebun adalah hobi yang menenangkan.|🪴
MARATHON|Maraton|me-re-thon|He finished the marathon in four hours.|Dia menyelesaikan maraton dalam empat jam.|
GYMNASTICS|Senam|jim-nes-tiks|Gymnastics needs strong muscles.|Senam butuh otot yang kuat.|🤸
SPECTATOR|Penonton|spek-tey-ter|Thousands of spectators came.|Ribuan penonton datang.|
WARM UP|Pemanasan|worm ap|Always warm up before running.|Selalu lakukan pemanasan sebelum berlari.|
MUSICAL INSTRUMENT|Alat musik|myuu-zi-kel in-stru-ment|Can you play a musical instrument?|Kamu bisa main alat musik?|🎹
OPPONENT|Lawan|e-pou-nent|Our opponent is very strong.|Lawan kami sangat kuat.|
COMPETITION|Kompetisi|kom-pe-ti-syen|I joined a singing competition.|Aku ikut kompetisi menyanyi.|
TABLE TENNIS|Tenis meja|tey-bel te-nis|We play table tennis after work.|Kami main tenis meja sepulang kerja.|🏓
WEIGHTLIFTING|Angkat besi|weyt-lif-ting|Indonesia won a medal in weightlifting.|Indonesia meraih medali di angkat besi.|🏋️
SKATEBOARD|Papan luncur|skeyt-bord|He rides a skateboard to school.|Dia naik papan luncur ke sekolah.|🛹
PENALTY KICK|Tendangan penalti|pe-nel-ti kik|He scored from a penalty kick.|Dia mencetak gol dari tendangan penalti.|
FINISH LINE|Garis finis|fi-nisy lain|She crossed the finish line first.|Dia melewati garis finis pertama.|🏁
BOARD GAME|Permainan papan|bord geym|We play a board game every Friday night.|Kami main permainan papan setiap Jumat malam.|🎲
@cuaca|Cuaca & Waktu|#3BA3E8
#1
SUN|Matahari|san|The sun is very bright.|Mataharinya sangat terik.|☀️
RAIN|Hujan|reyn|It's going to rain.|Sebentar lagi hujan.|🌧️
WIND|Angin|wind|The wind is strong today.|Anginnya kencang hari ini.|💨
SNOW|Salju|snou|Have you ever seen snow?|Pernahkah kamu melihat salju?|❄️
HOT|Panas|hot|Jakarta is hot today.|Jakarta panas hari ini.|🥵
COLD|Dingin|kould|The water is very cold.|Airnya sangat dingin.|🥶
WARM|Hangat|worm|Drink something warm.|Minumlah sesuatu yang hangat.|
SKY|Langit|skai|The sky is clear tonight.|Langitnya cerah malam ini.|
MOON|Bulan|muun|The moon looks big tonight.|Bulan terlihat besar malam ini.|🌙
STAR|Bintang|star|Look at all the stars!|Lihat semua bintang itu!|⭐
CLOUD|Awan|klaud|That cloud looks like a rabbit.|Awan itu mirip kelinci.|☁️
DAY|Hari|dey|Have a nice day!|Semoga harimu menyenangkan!|
WEEK|Minggu (pekan)|wiik|I go to the gym twice a week.|Aku ke gym dua kali seminggu.|
MONTH|Bulan (kalender)|manth|My birthday is next month.|Ulang tahunku bulan depan.|📅
YEAR|Tahun|yiir|Happy New Year!|Selamat Tahun Baru!|🎆
HOUR|Jam (durasi)|aur|The movie is two hours long.|Filmnya berdurasi dua jam.|
NOON|Tengah hari|nuun|Let's meet at noon.|Ayo bertemu tengah hari.|
NIGHT|Malam|nait|Good night, sleep well.|Selamat malam, tidur nyenyak.|🌃
STORM|Badai|storm|A storm is coming.|Badai akan datang.|⛈️
WET|Basah|wet|My shoes are wet from the rain.|Sepatuku basah kena hujan.|
#2
WEATHER|Cuaca|we-ther|The weather is nice today.|Cuacanya bagus hari ini.|
SUNSET|Matahari terbenam|san-set|Let's watch the sunset.|Ayo menonton matahari terbenam.|🌇
THUNDER|Guntur|than-der|The thunder was very loud.|Gunturnya sangat keras.|
RAINBOW|Pelangi|reyn-bou|Look, a rainbow!|Lihat, pelangi!|🌈
CLOUDY|Berawan|klau-di|It's cloudy this afternoon.|Siang ini berawan.|🌥️
MORNING|Pagi|mor-ning|I drink coffee every morning.|Aku minum kopi setiap pagi.|🌄
EVENING|Petang|iiv-ning|We walk in the park in the evening.|Kami berjalan di taman pada petang hari.|
TONIGHT|Malam ini|tu-nait|Are you free tonight?|Kamu luang malam ini?|
TOMORROW|Besok|tu-mo-rou|See you tomorrow!|Sampai jumpa besok!|
WEEKEND|Akhir pekan|wiik-end|What are you doing this weekend?|Apa rencanamu akhir pekan ini?|
SEASON|Musim|sii-zen|Indonesia has two seasons.|Indonesia punya dua musim.|
MINUTE|Menit|mi-nit|Wait a minute, please.|Tunggu sebentar, ya.|⏱️
CALENDAR|Kalender|ke-len-der|Mark the date on the calendar.|Tandai tanggalnya di kalender.|📆
MIDNIGHT|Tengah malam|mid-nait|The party ended at midnight.|Pestanya selesai tengah malam.|🕛
DRIZZLE|Gerimis|dri-zel|It's only a drizzle, let's go.|Cuma gerimis, ayo berangkat.|🌦️
TYPHOON|Topan|tai-fuun|The typhoon hit the Philippines.|Topan melanda Filipina.|🌀
AUTUMN|Musim gugur|o-tem|Leaves fall in autumn.|Daun berguguran di musim gugur.|🍂
SUMMER|Musim panas|sa-mer|Summer in Europe is long and hot.|Musim panas di Eropa panjang dan panas.|
WINTER|Musim dingin|win-ter|It snows in winter in Japan.|Di Jepang turun salju saat musim dingin.|☃️
BIRTHDAY|Ulang tahun|berth-dey|Happy birthday to you!|Selamat ulang tahun!|🎂
#3
LIGHTNING|Kilat|lait-ning|Lightning flashed across the sky.|Kilat menyambar di langit.|🌩️
YESTERDAY|Kemarin|yes-ter-dey|I met him yesterday.|Aku bertemu dengannya kemarin.|
AFTERNOON|Sore|af-ter-nuun|The meeting is this afternoon.|Rapatnya sore ini.|
RAINY SEASON|Musim hujan|rey-ni sii-zen|The rainy season starts in November.|Musim hujan dimulai bulan November.|
DRY SEASON|Musim kemarau|drai sii-zen|The dry season is very hot.|Musim kemarau sangat panas.|
WEATHER FORECAST|Prakiraan cuaca|we-ther for-kaast|The weather forecast says it will rain.|Prakiraan cuaca bilang akan hujan.|
HUMIDITY|Kelembapan|hyu-mi-di-ti|The humidity is high today.|Kelembapannya tinggi hari ini.|
THUNDERSTORM|Badai petir|than-der-storm|We stayed home during the thunderstorm.|Kami tetap di rumah saat badai petir.|
FORTNIGHT|Dua minggu|fort-nait|I'll be back in a fortnight.|Aku akan kembali dua minggu lagi.|
MILLENNIUM|Milenium|mi-le-ni-em|The year 2000 began a new millennium.|Tahun 2000 mengawali milenium baru.|
SUNSCREEN|Tabir surya|san-skriin|Wear sunscreen on sunny days.|Pakai tabir surya saat cuaca cerah.|🧴
SUNNY DAY|Hari cerah|sa-ni dey|It's a sunny day for a picnic.|Hari yang cerah untuk piknik.|
FULL MOON|Bulan purnama|ful muun|The full moon is bright tonight.|Bulan purnama terang malam ini.|🌕
DAY AFTER TOMORROW|Lusa|dey af-ter tu-mo-rou|The exam is the day after tomorrow.|Ujiannya lusa.|
LAST NIGHT|Tadi malam|last nait|It rained heavily last night.|Tadi malam hujan deras.|
NEXT MONTH|Bulan depan|nekst manth|We move next month.|Kami pindah bulan depan.|
EARLY MORNING|Pagi-pagi sekali|er-li mor-ning|Fishermen leave in the early morning.|Nelayan berangkat pagi-pagi sekali.|
HEATWAVE|Gelombang panas|hiit-weyv|Europe is having a heatwave.|Eropa sedang mengalami gelombang panas.|
LEAP YEAR|Tahun kabisat|liip yiir|February has 29 days in a leap year.|Februari punya 29 hari di tahun kabisat.|
OVERCAST|Mendung|ou-ver-kaast|The sky is overcast this morning.|Langit mendung pagi ini.|
@kota|Kota|#5C6B7A
#1
CITY|Kota|si-ti|Jakarta is a big city.|Jakarta adalah kota besar.|🏙️
TOWN|Kota kecil|taun|I grew up in a small town.|Aku tumbuh di kota kecil.|
PARK|Taman|park|Let's walk in the park.|Ayo jalan-jalan di taman.|
BANK|Bank|bengk|The bank closes at three.|Bank tutup jam tiga.|🏦
ZOO|Kebun binatang|zuu|We saw tigers at the zoo.|Kami melihat harimau di kebun binatang.|🦁
CAFE|Kafe|ke-fey|Let's meet at the cafe.|Ayo bertemu di kafe.|☕
LANE|Gang / lajur|leyn|Our house is in a small lane.|Rumah kami di gang kecil.|
TOWER|Menara|tau-er|The tower is 100 meters tall.|Menara itu setinggi 100 meter.|🗼
PLAZA|Alun-alun|pla-za|The plaza is full of food stalls.|Alun-alun penuh warung makan.|
SIGN|Papan tanda|sain|Read the sign carefully.|Baca papan tandanya dengan teliti.|🪧
STOP|Berhenti|stop|Stop at the red light.|Berhenti saat lampu merah.|🛑
LEFT|Kiri|left|Turn left at the bank.|Belok kiri di bank.|⬅️
RIGHT|Kanan|rait|The mosque is on your right.|Masjidnya ada di sebelah kananmu.|➡️
NEAR|Dekat|niir|The school is near my house.|Sekolahnya dekat rumahku.|
FAR|Jauh|far|Is the airport far from here?|Apakah bandara jauh dari sini?|
BLOCK|Blok|blok|Walk two blocks and turn right.|Jalan dua blok lalu belok kanan.|
POST|Pos (surat)|poust|The letter came by post.|Suratnya datang lewat pos.|📮
CROWD|Kerumunan|kraud|There is a big crowd at the station.|Ada kerumunan besar di stasiun.|
NOISE|Kebisingan|noiz|I can't sleep with all this noise.|Aku tidak bisa tidur dengan kebisingan ini.|
MAYOR|Wali kota|mey-er|The mayor opened the new park.|Wali kota meresmikan taman baru.|
#2
STREET|Jalan|striit|This street is always busy.|Jalan ini selalu ramai.|
MUSEUM|Museum|myu-zii-em|The museum is closed on Monday.|Museumnya tutup hari Senin.|🏛️
MOSQUE|Masjid|mosk|The mosque is near the market.|Masjidnya dekat pasar.|🕌
TEMPLE|Candi / kuil|tem-pel|Borobudur is a famous temple.|Borobudur adalah candi terkenal.|🛕
CHURCH|Gereja|cerc|The church is very old.|Gereja itu sangat tua.|⛪
TRAFFIC|Lalu lintas|tre-fik|The traffic is terrible today.|Lalu lintasnya parah hari ini.|
CORNER|Sudut jalan|kor-ner|The cafe is on the corner.|Kafenya ada di sudut jalan.|
BUILDING|Gedung|bil-ding|That building has 50 floors.|Gedung itu punya 50 lantai.|🏢
PARKING|Parkir|par-king|Parking is free on Sunday.|Parkir gratis hari Minggu.|🅿️
CINEMA|Bioskop|si-ne-ma|Let's go to the cinema.|Ayo ke bioskop.|🎦
VILLAGE|Desa|vi-lij|My grandparents live in a village.|Kakek nenekku tinggal di desa.|🏘️
CAPITAL|Ibu kota|ke-pi-tel|What is the capital of Japan?|Apa ibu kota Jepang?|
SIDEWALK|Trotoar|said-wok|Walk on the sidewalk.|Berjalanlah di trotoar.|
TUNNEL|Terowongan|ta-nel|The train goes through a tunnel.|Kereta melewati terowongan.|
POLICE|Polisi|po-liis|Call the police!|Panggil polisi!|🚓
STATUE|Patung|ste-cuu|There is a statue in the middle of the city.|Ada patung di tengah kota.|🗽
FOUNTAIN|Air mancur|faun-ten|Let's meet at the fountain.|Ayo bertemu di air mancur.|⛲
CROWDED|Ramai / padat|krau-ded|The bus is crowded in the morning.|Busnya padat di pagi hari.|
DOWNTOWN|Pusat kota|daun-taun|We had dinner downtown.|Kami makan malam di pusat kota.|
CITIZEN|Warga|si-ti-zen|Every citizen has the right to vote.|Setiap warga punya hak memilih.|
#3
RESTAURANT|Restoran|res-te-ront|This restaurant serves Padang food.|Restoran ini menyajikan masakan Padang.|
TRAFFIC LIGHT|Lampu lalu lintas|tre-fik lait|Wait for the traffic light to turn green.|Tunggu lampu lalu lintas berubah hijau.|🚦
POST OFFICE|Kantor pos|poust o-fis|The post office is next to the bank.|Kantor pos di sebelah bank.|🏤
FIRE STATION|Kantor pemadam kebakaran|fai-er stey-syen|The fire station is open 24 hours.|Kantor pemadam kebakaran buka 24 jam.|🚒
POLICE STATION|Kantor polisi|po-liis stey-syen|Report it to the police station.|Laporkan ke kantor polisi.|
SKYSCRAPER|Gedung pencakar langit|skai-skrey-per|Jakarta has many skyscrapers.|Jakarta punya banyak gedung pencakar langit.|
ZEBRA CROSSING|Zebra cross|zii-bra kro-sing|Cross the road at the zebra crossing.|Menyeberanglah di zebra cross.|
NEIGHBORHOOD|Lingkungan tempat tinggal|ney-ber-hud|Our neighborhood is quiet.|Lingkungan kami tenang.|
INTERSECTION|Perempatan|in-ter-sek-syen|Turn right at the next intersection.|Belok kanan di perempatan berikutnya.|
TRAFFIC JAM|Kemacetan|tre-fik jem|I was stuck in a traffic jam for two hours.|Aku terjebak macet selama dua jam.|
PEDESTRIAN|Pejalan kaki|pe-des-tri-en|Drivers must stop for pedestrians.|Pengemudi harus berhenti untuk pejalan kaki.|🚶
BUS STOP|Halte bus|bas stop|Wait for me at the bus stop.|Tunggu aku di halte bus.|🚏
CITY HALL|Balai kota|si-ti hol|The meeting is at city hall.|Rapatnya di balai kota.|
PUBLIC TRANSPORT|Transportasi umum|pab-lik trens-port|Use public transport to avoid traffic.|Pakai transportasi umum untuk menghindari macet.|
MONUMENT|Monumen|mo-nyu-ment|Monas is a famous monument in Jakarta.|Monas adalah monumen terkenal di Jakarta.|
POPULATION|Penduduk|po-pyu-ley-syen|The population of Jakarta is huge.|Penduduk Jakarta sangat banyak.|
GAS STATION|Pom bensin|ges stey-syen|Stop at the next gas station.|Berhenti di pom bensin berikutnya.|⛽
FOOTBRIDGE|Jembatan penyeberangan|fut-brij|Use the footbridge to cross the road.|Pakai jembatan penyeberangan untuk menyeberang.|
ROUNDABOUT|Bundaran|raund-e-baut|Take the second exit at the roundabout.|Ambil jalan keluar kedua di bundaran.|
CONSTRUCTION|Pembangunan|ken-strak-syen|There is road construction ahead.|Ada pembangunan jalan di depan.|🚧
`;
