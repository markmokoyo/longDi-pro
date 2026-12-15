/* ==========================================================================
   Long Di — ระบบข้อมูลสถานที่ (ออฟไลน์ + ดึงสดจากอินเทอร์เน็ต) และ Gemini AI
   ========================================================================== */

// รูปภาพสำรองในเครื่องตามประเภทธรรมชาติ (ใช้เมื่อภาพจากอินเทอร์เน็ตโหลดไม่สำเร็จ)
const FALLBACK_IMAGES = {
  "น้ำตก": {
    place: "images/erawan.jpg",
    hotel: "images/maekampong-hotel.jpg",
    food: "images/erawan-food.jpg"
  },
  "ทะเล": {
    place: "images/kohhong.jpg",
    hotel: "images/kohhong-hotel.jpg",
    food: "images/kohhong-food.jpg"
  },
  "ภูเขา": {
    place: "images/inthanon.jpg",
    hotel: "images/inthanon-hotel.jpg",
    food: "images/inthanon-food.jpg"
  }
};

// 1. ชุดข้อมูลสถานที่ท่องเที่ยวหลักในเครื่อง (6 แห่ง โหลดทันทีแม้ไม่มีอินเทอร์เน็ต)
const places = [
  {
    id: 1,
    name: "น้ำตกเอราวัณ",
    region: "กลาง",
    province: "กาญจนบุรี",
    type: "น้ำตก",
    budgetTier: "low",
    priceLabel: "1,200 – 2,200 บาท/วัน",
    entryFee: "ค่าเข้าอุทยาน 60 บาท",
    bestSeason: "ตุลาคม – กุมภาพันธ์",
    placeScore: 4.9,
    hotelScore: 4.7,
    foodScore: 4.8,
    lat: 14.3688,
    lng: 99.1445,
    image: "images/erawan.jpg",
    sourceLabel: "",
    wikiUrl: "",
    summary: "น้ำตกหินปูน 7 ชั้นสีเขียวมรกตท่ามกลางป่าไผ่และเส้นทางเดินศึกษาธรรมชาติที่ร่มรื่นตลอดปี",
    description:
      "อุทยานแห่งชาติเอราวัณโดดเด่นด้วยสายน้ำใสสีฟ้าอมเขียวที่ไหลลดหลั่นผ่านชั้นหินปูนถึง 7 ชั้น เหมาะกับการเดินป่าเบา ๆ ในช่วงเช้าแล้วลงเล่นน้ำคลายร้อน ก่อนกลับไปพักผ่อนริมแม่น้ำแควใหญ่ในช่วงเย็น",
    aiReason:
      "เหมาะสำหรับทริปวันหยุดสั้น ๆ ใกล้กรุงเทพฯ งบประมาณประหยัด เดินทางสะดวกและได้สัมผัสทั้งน้ำตกและบรรยากาศริมแม่น้ำ",
    reelCaption: "สายน้ำสีมรกต 7 ชั้นกลางป่ากาญจนบุรี เดินสบาย เย็นฉ่ำตลอดเส้นทาง",
    likes: 342,
    liked: false,
    comments: [
      { author: "ณัฐพล · นักเดินทาง", text: "ชั้น 5 ถึงชั้น 7 น้ำใสมากครับ แนะนำไปถึงตั้งแต่ 8 โมงเช้าคนยังไม่เยอะ" },
      { author: "พิมพ์ชนก", text: "พกขวดน้ำแบบใช้ซ้ำไปด้วยนะคะ เจ้าหน้าที่มีจุดมัดจำขวดก่อนขึ้นชั้นบน" }
    ],
    nearby: [
      {
        category: "ที่พัก",
        name: "ริมแคว ริเวอร์ไซด์ รีสอร์ท",
        rating: 4.7,
        distance: "ห่าง 3.2 กม.",
        price: "ประมาณ 1,450 บาท/คืน",
        lat: 14.3512,
        lng: 99.1318,
        image: "images/erawan-hotel.jpg"
      },
      {
        category: "ร้านอาหาร",
        name: "ครัวริมน้ำตก เอราวัณ",
        rating: 4.8,
        distance: "ห่าง 0.8 กม.",
        price: "เฉลี่ย 150 – 280 บาท/คน",
        lat: 14.3645,
        lng: 99.1469,
        image: "images/erawan-food.jpg"
      }
    ]
  },
  {
    id: 2,
    name: "เกาะห้อง (อุทยานแห่งชาติธารโบกขรณี)",
    region: "ใต้",
    province: "กระบี่",
    type: "ทะเล",
    budgetTier: "mid",
    priceLabel: "2,400 – 3,500 บาท/วัน",
    entryFee: "ค่าเข้าอุทยาน 60 บาท (ไม่รวมค่าเรือ)",
    bestSeason: "พฤศจิกายน – เมษายน",
    placeScore: 4.9,
    hotelScore: 4.8,
    foodScore: 4.7,
    lat: 8.0785,
    lng: 98.6789,
    image: "images/kohhong.jpg",
    sourceLabel: "",
    wikiUrl: "",
    summary: "เวิ้งทะเลลากูนน้ำใสโอบล้อมด้วยผาหินปูนสูงตระหง่าน พร้อมจุดชมวิว 360 องศาเหนือทะเลอันดามัน",
    description:
      "เกาะห้องเป็นหนึ่งในเกาะที่สงบและสะอาดที่สุดของจังหวัดกระบี่ ไฮไลต์คือการพายคายักเข้าชมห้องทะเลด้านใน และเดินขึ้นบันไดสู่จุดชมวิว 360 องศาเพื่อมองเห็นหมู่เกาะน้อยใหญ่ในอ่าวพังงา–กระบี่",
    aiReason:
      "ลงตัวสำหรับผู้ที่ชอบทะเลน้ำใสสงบ ไม่พลุกพล่าน และสามารถพักฝั่งอ่าวนางหรือหาดคลองม่วงในงบประมาณระดับกลาง",
    reelCaption: "แสงเช้าบนหาดทรายขาวและผาหินปูนที่โอบล้อมทะเลในไว้เหมือนห้องส่วนตัว",
    likes: 518,
    liked: false,
    comments: [
      { author: "กิตติศักดิ์", text: "จุดชมวิว 360 องศาคุ้มค่าเหนื่อยมากครับ ลมพัดเย็นสบายสุด ๆ" },
      { author: "อารยา", text: "น้ำใสจนเห็นปลาเสือริมหาดเลย เหมาะกับการมาพายคายักมาก" }
    ],
    nearby: [
      {
        category: "ที่พัก",
        name: "คลองม่วง บีช เฮาส์",
        rating: 4.8,
        distance: "ท่าเรือห่าง 20 นาที",
        price: "ประมาณ 2,200 บาท/คืน",
        lat: 8.0592,
        lng: 98.7584,
        image: "images/kohhong-hotel.jpg"
      },
      {
        category: "ร้านอาหาร",
        name: "เรือนไม้ ซีฟู้ด คลองม่วง",
        rating: 4.7,
        distance: "ใกล้ท่าเรือทับแขก",
        price: "เฉลี่ย 250 – 450 บาท/คน",
        lat: 8.0521,
        lng: 98.7623,
        image: "images/kohhong-food.jpg"
      }
    ]
  },
  {
    id: 3,
    name: "เส้นทางศึกษาธรรมชาติกิ่วแม่ปาน ดอยอินทนนท์",
    region: "เหนือ",
    province: "เชียงใหม่",
    type: "ภูเขา",
    budgetTier: "mid",
    priceLabel: "1,800 – 3,000 บาท/วัน",
    entryFee: "ค่าเข้าอุทยาน 60 บาท + ค่าไกด์ท้องถิ่น 200 บาท/กลุ่ม",
    bestSeason: "พฤศจิกายน – กุมภาพันธ์",
    placeScore: 4.9,
    hotelScore: 4.6,
    foodScore: 4.8,
    lat: 18.5567,
    lng: 98.4819,
    image: "images/inthanon.jpg",
    sourceLabel: "",
    wikiUrl: "",
    summary: "ทางเดินสันเขาระยะทาง 3 กิโลเมตรผ่านป่าดิบเขาก่อนเปิดสู่ทุ่งหญ้ากึ่งอัลไพน์และทะเลหมอกยามเช้า",
    description:
      "กิ่วแม่ปานมอบประสบการณ์เดินเขาที่เข้าถึงง่ายแต่เต็มไปด้วยความหลากหลายทางนิเวศ ตั้งแต่ป่ามอสส์ชุ่มชื้น น้ำตกกลางป่า ไปจนถึงสันเขากว้างที่มองเห็นแสงแรกกระทบยอดดอยของเชียงใหม่",
    aiReason:
      "เหมาะกับสายรักภูเขาและอากาศเย็นสบาย พร้อมเลือกพักโฮมสเตย์บนดอยและลิ้มลองอาหารเหนือพื้นเมืองระหว่างทาง",
    reelCaption: "เดินรับลมหนาวบนสันเขากิ่วแม่ปาน วันที่ทะเลหมอกคลอเคลียยอดดอย",
    likes: 476,
    liked: false,
    comments: [
      { author: "ศิริพร", text: "แนะนำให้เริ่มเดินรอบ 06:30 น. แสงสวยและยังเห็นทะเลหมอกชัดค่ะ" },
      { author: "ธนวัฒน์", text: "น้องไกด์ชาวม้งให้ความรู้เรื่องต้นไม้และกุหลาบพันปีดีมากครับ" }
    ],
    nearby: [
      {
        category: "ที่พัก",
        name: "บ้านแม่กลางหลวง ฮิลล์ไซด์",
        rating: 4.6,
        distance: "ห่าง 12 กม.",
        price: "ประมาณ 1,600 บาท/คืน",
        lat: 18.5415,
        lng: 98.5453,
        image: "images/inthanon-hotel.jpg"
      },
      {
        category: "ร้านอาหาร",
        name: "ครัวพื้นบ้าน ข้าวซอยอินทนนท์",
        rating: 4.8,
        distance: "ห่าง 10 กม.",
        price: "เฉลี่ย 120 – 220 บาท/คน",
        lat: 18.5446,
        lng: 98.5378,
        image: "images/inthanon-food.jpg"
      }
    ]
  },
  {
    id: 4,
    name: "อุทยานแห่งชาติภูกระดึง",
    region: "อีสาน",
    province: "เลย",
    type: "ภูเขา",
    budgetTier: "low",
    priceLabel: "1,000 – 1,500 บาท/วัน",
    entryFee: "ค่าเข้าอุทยาน 40 บาท",
    bestSeason: "ตุลาคม – มกราคม",
    placeScore: 4.8,
    hotelScore: 4.4,
    foodScore: 4.7,
    lat: 16.8856,
    lng: 101.7875,
    image: "images/phukradueng.jpg",
    sourceLabel: "",
    wikiUrl: "",
    summary: "ที่ราบสูงรูปหัวใจกลางป่าสนสองใบ จุดชมพระอาทิตย์ขึ้นที่ผานกแอ่นและพระอาทิตย์ตกที่ผาหล่มสัก",
    description:
      "ภูกระดึงเป็นจุดหมายคลาสสิกของการเดินเท้าพิชิตยอดเขาในภาคอีสาน เมื่อขึ้นถึงหลังแปจะพบลานทุ่งหญ้า ป่าสน และหน้าผาชมวิวหลายแห่งที่เชื่อมถึงกันด้วยบรรยากาศเงียบสงบเป็นกันเอง",
    aiReason:
      "ตอบโจทย์สายผจญภัยและกลุ่มเพื่อนที่เน้นคุมงบประมาณ ใช้จ่ายคุ้มค่าทั้งค่ากางเต็นท์และอาหารพื้นบ้านบนยอดภู",
    reelCaption: "กว่าจะถึงยอดภูอาจเหนื่อยสักหน่อย แต่ลมหนาวใต้ร่มสนบนผานกแอ่นทำให้ลืมความล้าทั้งหมด",
    likes: 389,
    liked: false,
    comments: [
      { author: "เอกชัย", text: "ซำแฮกท้าทายสมชื่อจริง ๆ ครับ แต่ข้างบนอากาศดีจนไม่อยากลง" },
      { author: "มินตรา", text: "หมูกระทะกับส้มตำบนภูคือที่สุดหลังเดินกลับจากผาหล่มสัก" }
    ],
    nearby: [
      {
        category: "ที่พัก",
        name: "เรือนรับรองป่าสน วังกวาง",
        rating: 4.4,
        distance: "บนยอดภูวังกวาง",
        price: "ประมาณ 800 บาท/คืน",
        lat: 16.8726,
        lng: 101.7734,
        image: "images/phukradueng-hotel.jpg"
      },
      {
        category: "ร้านอาหาร",
        name: "ครัวอีสาน ริมผาศรีฐาน",
        rating: 4.7,
        distance: "บริเวณศูนย์บริการวังกวาง",
        price: "เฉลี่ย 90 – 180 บาท/คน",
        lat: 16.8742,
        lng: 101.7745,
        image: "images/phukradueng-food.jpg"
      }
    ]
  },
  {
    id: 5,
    name: "เกาะหลีเป๊ะ (หมู่เกาะอาดัง–ราวี)",
    region: "ใต้",
    province: "สตูล",
    type: "ทะเล",
    budgetTier: "high",
    priceLabel: "3,800 – 5,500 บาท/วัน",
    entryFee: "ค่าธรรมเนียมอุทยาน 40 บาท (ไม่รวมเรือสปีดโบ๊ท)",
    bestSeason: "พฤศจิกายน – เมษายน",
    placeScore: 4.9,
    hotelScore: 4.9,
    foodScore: 4.8,
    lat: 6.4911,
    lng: 99.3025,
    image: "images/lipe.jpg",
    sourceLabel: "",
    wikiUrl: "",
    summary: "เกาะปลายด้ามขวานที่ขึ้นชื่อเรื่องหาดทรายละเอียดราวแป้ง แนวปะการังสีสันสดใส และพระอาทิตย์ตกริมหาดซันเซ็ต",
    description:
      "เกาะหลีเป๊ะมีเสน่ห์เฉพาะตัวด้วยน้ำทะเลสีฟ้าไล่เฉดรอบเกาะ สามารถเดินเท้าจากหาดพัทยาไปยังหาดซันไรส์ได้ในไม่กี่นาที เหมาะกับการพักผ่อนริมทะเลเต็มรูปแบบและดำน้ำตื้นดูปะการังในอุทยานตะรุเตา",
    aiReason:
      "เหมาะสำหรับทริปพักผ่อนระดับพรีเมียม ต้องการรีสอร์ทติดชายหาดเงียบสงบพร้อมมื้อซีฟู้ดสดใหม่ริมทะเล",
    reelCaption: "น้ำทะเลใสราวกระจกและแนวหาดทรายขาวละเอียดที่เกาะหลีเป๊ะ จังหวัดสตูล",
    likes: 624,
    liked: false,
    comments: [
      { author: "ปวีณา", text: "หาดซันไรส์ตอนเช้าสวยสงบมาก เดินออกจากหน้าห้องก็เจอทะเลเลย" },
      { author: "ธนกร", text: "แนวปะการังที่ร่องน้ำจาบังสวยมากครับ แนะนำเช่าเรือหางยาวครึ่งวัน" }
    ],
    nearby: [
      {
        category: "ที่พัก",
        name: "ซันไรส์ บีช ฟรอนท์ วิลล่า",
        rating: 4.9,
        distance: "ติดหาดซันไรส์",
        price: "ประมาณ 3,900 บาท/คืน",
        lat: 6.4932,
        lng: 99.3082,
        image: "images/lipe-hotel.jpg"
      },
      {
        category: "ร้านอาหาร",
        name: "ชาวเล ซีฟู้ด เทอร์เรซ",
        rating: 4.8,
        distance: "ห่าง 0.5 กม.",
        price: "เฉลี่ย 350 – 650 บาท/คน",
        lat: 6.4898,
        lng: 99.3041,
        image: "images/lipe-food.jpg"
      }
    ]
  },
  {
    id: 6,
    name: "หมู่บ้านแม่กำปอง และน้ำตกแม่กำปอง",
    region: "เหนือ",
    province: "เชียงใหม่",
    type: "น้ำตก",
    budgetTier: "mid",
    priceLabel: "1,600 – 2,800 บาท/วัน",
    entryFee: "เข้าชมฟรี",
    bestSeason: "ตลอดทั้งปี (อากาศเย็นเป็นพิเศษ พ.ย. – ก.พ.)",
    placeScore: 4.8,
    hotelScore: 4.8,
    foodScore: 4.9,
    lat: 18.8655,
    lng: 99.3526,
    image: "images/maekampong.jpg",
    sourceLabel: "",
    wikiUrl: "",
    summary: "ชุมชนกลางหุบเขาที่มีลำธารและน้ำตก 7 ชั้นไหลผ่านหมู่บ้าน พร้อมร้านกาแฟไม้และโฮมสเตย์ท่ามกลางป่าครึ้ม",
    description:
      "แม่กำปองผสานวิถีชีวิตชุมชนล้านนาเข้ากับธรรมชาติได้อย่างลงตัว จากใจกลางหมู่บ้านสามารถเดินขึ้นไปชมความชุ่มชื้นของน้ำตกแม่กำปอง แล้วแวะจิบกาแฟคั่วท้องถิ่นริมระเบียงที่มองเห็นหลังคาบ้านไม้ลดหลั่นไปตามแนวเขา",
    aiReason:
      "เหมาะกับการพักผ่อนแบบช้า ๆ ในภาคเหนือ งบปานกลาง ได้ทั้งความสดชื่นจากน้ำตก คาเฟ่กลางป่า และโฮมสเตย์อบอุ่น",
    reelCaption: "เสียงน้ำตกและกลิ่นกาแฟคั่วหอมกรุ่นในหมู่บ้านเล็กกลางหุบเขาเชียงใหม่",
    likes: 495,
    liked: false,
    comments: [
      { author: "สุพิชญา", text: "ช่วงปลายฝนต้นหนาวหมอกลอยต่ำเหนือหลังคาหมู่บ้าน บรรยากาศดีมากค่ะ" },
      { author: "วรวุฒิ", text: "ไส้อั่วสมุนไพรกับกาแฟดริปข้างลำธารเข้ากันสุด ๆ" }
    ],
    nearby: [
      {
        category: "ที่พัก",
        name: "เฮือนริมธาร โฮมสเตย์ แม่กำปอง",
        rating: 4.8,
        distance: "ห่างน้ำตก 0.6 กม.",
        price: "ประมาณ 1,500 บาท/คืน",
        lat: 18.8664,
        lng: 99.3497,
        image: "images/maekampong-hotel.jpg"
      },
      {
        category: "ร้านอาหาร",
        name: "โรงคั่วกาแฟ & ครัวไส้อั่วป้าณี",
        rating: 4.9,
        distance: "ห่างน้ำตก 0.4 กม.",
        price: "เฉลี่ย 120 – 250 บาท/คน",
        lat: 18.8659,
        lng: 99.3508,
        image: "images/maekampong-food.jpg"
      }
    ]
  }
];

// รายชื่อสถานที่ท่องเที่ยวเพิ่มเติมสำหรับดึงข้อมูลสดจาก Thai Wikipedia API (18 แห่งทั่วไทย)
const INTERNET_PLACE_SEEDS = [
  { wikiTitle: "หมู่เกาะสิมิลัน", region: "ใต้", province: "พังงา", type: "ทะเล", budgetTier: "high", priceLabel: "3,500 – 5,200 บาท/วัน", bestSeason: "พฤศจิกายน – เมษายน", lat: 8.65, lng: 97.64, stay: "เขาหลัก ซีวิว รีสอร์ท", food: "ครัวประมงทับละมุ" },
  { wikiTitle: "ดอยหลวงเชียงดาว", region: "เหนือ", province: "เชียงใหม่", type: "ภูเขา", budgetTier: "low", priceLabel: "1,100 – 1,800 บาท/วัน", bestSeason: "พฤศจิกายน – กุมภาพันธ์", lat: 19.3992, lng: 98.8767, stay: "บ้านระเบียงดาว โฮมสเตย์", food: "ครัวขาหมูเชียงดาว" },
  { wikiTitle: "น้ำตกทีลอซู", region: "เหนือ", province: "ตาก", type: "น้ำตก", budgetTier: "mid", priceLabel: "1,800 – 2,900 บาท/วัน", bestSeason: "พฤศจิกายน – กุมภาพันธ์", lat: 15.9269, lng: 98.7533, stay: "อุ้มผาง คันทรี ฮัท", food: "ครัวริมห้วยอุ้มผาง" },
  { wikiTitle: "อุทยานแห่งชาติเขาใหญ่", region: "อีสาน", province: "นครราชสีมา", type: "ภูเขา", budgetTier: "mid", priceLabel: "1,800 – 3,200 บาท/วัน", bestSeason: "ตลอดทั้งปี", lat: 14.4392, lng: 101.3722, stay: "ธนะรัชต์ ฮิลล์ไซด์ วิลล่า", food: "ครัวเขาใหญ่ ริมเนิน" },
  { wikiTitle: "เกาะกูด", region: "กลาง", province: "ตราด", type: "ทะเล", budgetTier: "high", priceLabel: "3,600 – 5,500 บาท/วัน", bestSeason: "พฤศจิกายน – พฤษภาคม", lat: 11.6589, lng: 102.5672, stay: "คลองเจ้า บีช วิลล่า", food: "นุชชี่ ซีฟู้ด เกาะกูด" },
  { wikiTitle: "ภูชี้ฟ้า", region: "เหนือ", province: "เชียงราย", type: "ภูเขา", budgetTier: "low", priceLabel: "1,000 – 1,600 บาท/วัน", bestSeason: "พฤศจิกายน – กุมภาพันธ์", lat: 19.8511, lng: 100.4536, stay: "บ้านพักภูชี้ฟ้า ฮิลล์", food: "ครัวดอยผาหม่น" },

  { wikiTitle: "อุทยานแห่งชาติเขาสก", region: "ใต้", province: "สุราษฎร์ธานี", type: "ภูเขา", budgetTier: "mid", priceLabel: "2,200 – 3,500 บาท/วัน", bestSeason: "ธันวาคม – เมษายน", lat: 8.9167, lng: 98.5333, stay: "แพพันวารีย์ เขื่อนเชี่ยวหลาน", food: "ครัวริมเขื่อนรัชชประภา" },
  { wikiTitle: "หมู่เกาะพีพี", region: "ใต้", province: "กระบี่", type: "ทะเล", budgetTier: "high", priceLabel: "3,500 – 5,400 บาท/วัน", bestSeason: "พฤศจิกายน – เมษายน", lat: 7.7407, lng: 98.7784, stay: "ลองบีช พีพี รีสอร์ท", food: "ครัวต้นไทร ซีฟู้ด" },
  { wikiTitle: "น้ำตกห้วยแม่ขมิ้น", region: "กลาง", province: "กาญจนบุรี", type: "น้ำตก", budgetTier: "low", priceLabel: "1,100 – 1,900 บาท/วัน", bestSeason: "ตุลาคม – กุมภาพันธ์", lat: 14.6406, lng: 98.9858, stay: "แพริมเขื่อนศรีนครินทร์", food: "ครัวปลาคังเขื่อนศรีฯ" },
  { wikiTitle: "ภูทับเบิก", region: "เหนือ", province: "เพชรบูรณ์", type: "ภูเขา", budgetTier: "low", priceLabel: "1,200 – 2,000 บาท/วัน", bestSeason: "กันยายน – กุมภาพันธ์", lat: 16.9061, lng: 101.1036, stay: "ไร่ริมผา ภูทับเบิก", food: "ครัวกะหล่ำปลี วิวหมอก" },
  { wikiTitle: "เกาะเต่า", region: "ใต้", province: "สุราษฎร์ธานี", type: "ทะเล", budgetTier: "mid", priceLabel: "2,400 – 3,600 บาท/วัน", bestSeason: "กุมภาพันธ์ – กันยายน", lat: 10.0956, lng: 99.8404, stay: "ทรายรี บีช บังกะโล", food: "บาราคูด้า ริมหาดทรายรี" },
  { wikiTitle: "อุทยานแห่งชาติภูเรือ", region: "อีสาน", province: "เลย", type: "ภูเขา", budgetTier: "low", priceLabel: "1,100 – 1,800 บาท/วัน", bestSeason: "พฤศจิกายน – กุมภาพันธ์", lat: 17.4883, lng: 101.3514, stay: "ภูเรือ แซงค์ทัวรี รีสอร์ท", food: "ครัวภูเรือ อาหารพื้นบ้าน" },

  { wikiTitle: "หมู่เกาะสุรินทร์", region: "ใต้", province: "พังงา", type: "ทะเล", budgetTier: "mid", priceLabel: "2,500 – 3,800 บาท/วัน", bestSeason: "พฤศจิกายน – เมษายน", lat: 9.4167, lng: 97.8667, stay: "บ้านพักอ่าวช่องขาด", food: "ร้านอาหารท่าเรือคุระบุรี" },
  { wikiTitle: "น้ำตกตาดโตน", region: "อีสาน", province: "ชัยภูมิ", type: "น้ำตก", budgetTier: "low", priceLabel: "900 – 1,500 บาท/วัน", bestSeason: "กรกฎาคม – พฤศจิกายน", lat: 15.9806, lng: 102.0369, stay: "เรือนพักภูแลนคา", food: "ส้มตำไก่ย่าง หน้าตาดโตน" },
  { wikiTitle: "อุทยานแห่งชาติหมู่เกาะช้าง", region: "กลาง", province: "ตราด", type: "ทะเล", budgetTier: "mid", priceLabel: "2,000 – 3,400 บาท/วัน", bestSeason: "พฤศจิกายน – เมษายน", lat: 12.0472, lng: 102.3236, stay: "หาดทรายขาว บูทีค รีสอร์ท", food: "เจ๊อิ๋ว ซีฟู้ด เกาะช้าง" },
  { wikiTitle: "อุทยานแห่งชาติดอยสุเทพ-ปุย", region: "เหนือ", province: "เชียงใหม่", type: "ภูเขา", budgetTier: "mid", priceLabel: "1,600 – 2,600 บาท/วัน", bestSeason: "พฤศจิกายน – กุมภาพันธ์", lat: 18.8049, lng: 98.9216, stay: "บ้านพักดอยปุย วิวดอย", food: "เฮือนเพ็ญ อาหารเหนือ" },
  { wikiTitle: "น้ำตกห้วยหลวง", region: "อีสาน", province: "อุบลราชธานี", type: "น้ำตก", budgetTier: "low", priceLabel: "1,000 – 1,500 บาท/วัน", bestSeason: "สิงหาคม – ธันวาคม", lat: 14.4394, lng: 105.2747, stay: "เรือนรับรองภูจองนายอย", food: "ครัวปลาย่าง โขงเจียม" },
  { wikiTitle: "อุทยานแห่งชาติดอยผ้าห่มปก", region: "เหนือ", province: "เชียงใหม่", type: "ภูเขา", budgetTier: "low", priceLabel: "1,100 – 1,800 บาท/วัน", bestSeason: "พฤศจิกายน – กุมภาพันธ์", lat: 20.0439, lng: 99.1464, stay: "บ้านพักน้ำพุร้อนฝาง", food: "ครัวฝาง ดอยอ่างขาง" }
];

// ตัวแปรสถานะของแอปพลิเคชัน
let nextPlaceId = 100;
let loadedSeedOffset = 0;
let isLoadingInternet = false;
let currentHomeCategory = "ทั้งหมด";
let activeOnlineSearch = false;
let lastListPage = "home";
let currentDetailPlace = places[0];
let activeCommentPlaceId = null;

// คีย์เก็บ Gemini API Key ใน localStorage ของเบราว์เซอร์
const GEMINI_STORAGE_KEY = "longdi_gemini_api_key";
// ลำดับโมเดลที่ลองใช้: ตัวแรกตอบเร็วและเสถียรที่สุด ตัวถัดไปเป็นตัวสำรองเมื่อมีผู้ใช้หนาแน่น (HTTP 429/5xx) หรือตอบช้าเกินไป
const GEMINI_MODELS = ["gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-4-hydrogen"];
const GEMINI_MODEL = GEMINI_MODELS[0];
const GEMINI_LAST_MODEL_KEY = "longdi_gemini_last_model";
const GEMINI_TIMEOUT_MS = 30000;
const WIKI_TIMEOUT_MS = 5000;
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";

// ไอคอน SVG ขนาดเล็ก (Minimal 1.5px stroke)
const ICONS = {
  star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/></svg>',
  heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  comment: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>',
  share: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>'
};

// ป้องกันอักขระพิเศษเมื่อแสดงข้อความจากผู้ใช้หรือ API
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

// ---------------- 2. ระบบสลับหน้าจอ (Section Switching) ----------------
function showPage(pageId) {
  document.querySelectorAll(".page").forEach((section) => {
    section.classList.remove("active");
  });
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  if (pageId === "home" || pageId === "ai-filter") {
    lastListPage = pageId;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------------- 3. ดึงข้อมูลสถานที่ท่องเที่ยวเพิ่มเติมจากอินเทอร์เน็ต (Thai Wikipedia API) ----------------
function buildPlaceFromWiki(seed, wikiPage) {
  const fallback = FALLBACK_IMAGES[seed.type] || FALLBACK_IMAGES["ภูเขา"];
  const rawExtract = (wikiPage?.extract || "").replace(/\s+/g, " ").trim();
  const cleanSummary = rawExtract
    ? rawExtract.slice(0, 145) + (rawExtract.length > 145 ? "..." : "")
    : `แหล่งท่องเที่ยวธรรมชาติประเภท${seed.type}ยอดนิยมในจังหวัด${seed.province} ภาค${seed.region}`;
  const fullDescription = rawExtract || cleanSummary;

  const coord = wikiPage?.coordinates?.[0];
  const lat = coord?.lat || seed.lat;
  const lng = coord?.lon || seed.lng;
  const imgUrl = wikiPage?.thumbnail?.source || fallback.place;
  const title = wikiPage?.title || seed.wikiTitle;

  return {
    id: nextPlaceId++,
    name: title,
    region: seed.region,
    province: seed.province,
    type: seed.type,
    budgetTier: seed.budgetTier || "mid",
    priceLabel: seed.priceLabel || "1,500 – 3,000 บาท/วัน",
    entryFee: "ตรวจสอบค่าธรรมเนียมหน้าพื้นที่",
    bestSeason: seed.bestSeason || "พฤศจิกายน – กุมภาพันธ์",
    placeScore: 4.8,
    hotelScore: 4.6,
    foodScore: 4.7,
    lat,
    lng,
    image: imgUrl,
    fallbackImage: fallback.place,
    sourceLabel: "ข้อมูลจาก Wikipedia",
    wikiUrl: `https://th.wikipedia.org/wiki/${encodeURIComponent(title)}`,
    summary: cleanSummary,
    description: fullDescription,
    aiReason: `สถานที่ท่องเที่ยวยอดนิยมในจังหวัด${seed.province} เหมาะสำหรับผู้ที่มองหาบรรยากาศ${seed.type}ในภาค${seed.region}`,
    reelCaption: `${title} · จังหวัด${seed.province} อีกหนึ่งจุดหมายธรรมชาติที่น่าออกเดินทางไปสัมผัส`,
    likes: 210 + Math.floor(Math.random() * 260),
    liked: false,
    comments: [
      { author: "นักเดินทาง Long Di", text: `บรรยากาศที่${title}สวยงามมากครับ แนะนำเผื่อเวลาเดินทางช่วงเช้า` }
    ],
    nearby: [
      {
        category: "ที่พัก",
        name: seed.stay || `ที่พักใกล้${title}`,
        rating: 4.6,
        distance: "บริเวณใกล้เคียง",
        price: seed.budgetTier === "high" ? "ประมาณ 3,200 บาท/คืน" : seed.budgetTier === "low" ? "ประมาณ 950 บาท/คืน" : "ประมาณ 1,800 บาท/คืน",
        lat: lat + 0.012,
        lng: lng - 0.01,
        image: fallback.hotel
      },
      {
        category: "ร้านอาหาร",
        name: seed.food || `ครัวท้องถิ่นใกล้${title}`,
        rating: 4.7,
        distance: "บริเวณใกล้เคียง",
        price: "เฉลี่ย 150 – 350 บาท/คน",
        lat: lat - 0.008,
        lng: lng + 0.009,
        image: fallback.food
      }
    ]
  };
}

async function loadMoreInternetPlaces(batchSize = 6) {
  if (isLoadingInternet || loadedSeedOffset >= INTERNET_PLACE_SEEDS.length) return;
  isLoadingInternet = true;

  const btn = document.getElementById("load-more-btn");
  const statusEl = document.getElementById("online-status");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "กำลังดึงข้อมูลสถานที่จากอินเทอร์เน็ต...";
  }
  if (statusEl) {
    statusEl.textContent = "กำลังเชื่อมต่อข้อมูลสถานที่ท่องเที่ยวเพิ่มเติมจาก Wikipedia ภาษาไทย...";
  }

  const batch = INTERNET_PLACE_SEEDS.slice(loadedSeedOffset, loadedSeedOffset + batchSize);
  const titlesParam = batch.map((s) => s.wikiTitle).join("|");
  const url =
    `https://th.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1` +
    `&prop=extracts|pageimages|coordinates&exintro=1&explaintext=1&exsentences=3` +
    `&piprop=thumbnail&pithumbsize=900&titles=${encodeURIComponent(titlesParam)}`;

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const pagesObj = data?.query?.pages || {};
    const pagesList = Object.values(pagesObj);
    const redirectMap = {};
    (data?.query?.redirects || []).forEach((r) => {
      redirectMap[r.from] = r.to;
    });

    const addedCount = batch.reduce((count, seed) => {
      const resolvedTitle = redirectMap[seed.wikiTitle] || seed.wikiTitle;
      if (places.some((p) => p.name === seed.wikiTitle || p.name === resolvedTitle)) return count;
      const matchedWiki =
        pagesList.find((pg) => pg.title === resolvedTitle) ||
        pagesList.find((pg) => pg.title === seed.wikiTitle) ||
        pagesList.find((pg) => pg.title && pg.title.includes(seed.wikiTitle.replace("อุทยานแห่งชาติ", "")));
      places.push(buildPlaceFromWiki(seed, matchedWiki));
      return count + 1;
    }, 0);

    loadedSeedOffset += batch.length;
    updatePlaceCountUI();
    updateProvinceOptions();
    if (!activeOnlineSearch) {
      refreshHomeGrid();
    }
    renderReels();

    if (statusEl) {
      statusEl.textContent = `ดึงข้อมูลเพิ่มเติมจากอินเทอร์เน็ตสำเร็จ (+${addedCount} แห่ง) · รวมทั้งหมด ${places.length} แห่ง`;
    }
  } catch (err) {
    // กรณีไม่มีอินเทอร์เน็ต ยังคงเพิ่มข้อมูลพื้นฐานจากรายการสำรองได้
    batch.forEach((seed) => {
      if (!places.some((p) => p.name === seed.wikiTitle)) {
        places.push(buildPlaceFromWiki(seed, null));
      }
    });
    loadedSeedOffset += batch.length;
    updatePlaceCountUI();
    updateProvinceOptions();
    if (!activeOnlineSearch) refreshHomeGrid();
    renderReels();

    if (statusEl) {
      statusEl.textContent = "ไม่สามารถเชื่อมต่ออินเทอร์เน็ตได้ในขณะนี้ จึงแสดงข้อมูลสำรองในระบบแทน";
    }
  } finally {
    isLoadingInternet = false;
    updateLoadMoreButton();
  }
}

// ค้นหาสถานที่ท่องเที่ยวใดก็ได้ในไทยแบบสดจาก Thai Wikipedia API
async function searchOnlinePlaces(event) {
  event.preventDefault();
  const input = document.getElementById("online-search-input");
  const statusEl = document.getElementById("online-status");
  const clearBtn = document.getElementById("online-clear-btn");
  const query = input.value.trim();

  if (!query) {
    clearOnlineSearch();
    return;
  }

  activeOnlineSearch = true;
  if (clearBtn) clearBtn.hidden = false;
  if (statusEl) statusEl.textContent = `กำลังค้นหา "${query}" จากอินเทอร์เน็ต...`;

  const url =
    `https://th.wikipedia.org/w/api.php?action=query&format=json&origin=*` +
    `&generator=search&gsrsearch=${encodeURIComponent(query + " ท่องเที่ยว ไทย")}&gsrlimit=6` +
    `&prop=extracts|pageimages|coordinates&exintro=1&explaintext=1&exsentences=3` +
    `&piprop=thumbnail&pithumbsize=900`;

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const pagesObj = data?.query?.pages || {};
    const wikiResults = Object.values(pagesObj).sort((a, b) => (a.index || 99) - (b.index || 99));

    if (!wikiResults.length) {
      const localMatches = places.filter(
        (p) => p.name.includes(query) || p.province.includes(query) || p.description.includes(query)
      );
      renderPlaceCards(localMatches, "place-list", false);
      statusEl.textContent = localMatches.length
        ? `พบในรายการเดิม ${localMatches.length} แห่งสำหรับคำค้น "${query}"`
        : `ไม่พบสถานที่ที่ตรงกับ "${query}" ลองใช้ชื่อสถานที่หรือจังหวัดอื่นดูครับ`;
      return;
    }

    const searchCards = wikiResults.map((pg) => {
      const existing = places.find((p) => p.name === pg.title);
      if (existing) return existing;

      const textSample = `${pg.title} ${pg.extract || ""}`;
      const inferredType = textSample.includes("น้ำตก")
        ? "น้ำตก"
        : textSample.includes("เกาะ") || textSample.includes("หาด") || textSample.includes("ทะเล")
        ? "ทะเล"
        : "ภูเขา";

      const seed = {
        wikiTitle: pg.title,
        region: inferRegionFromText(textSample),
        province: inferProvinceFromText(textSample),
        type: inferredType,
        budgetTier: "mid",
        priceLabel: "1,500 – 3,000 บาท/วัน",
        bestSeason: "ตรวจสอบตามฤดูกาล",
        lat: pg.coordinates?.[0]?.lat || 13.7563,
        lng: pg.coordinates?.[0]?.lon || 100.5018,
        stay: `ที่พักแนะนำใกล้ ${pg.title}`,
        food: `ร้านอาหารท้องถิ่นใกล้ ${pg.title}`
      };

      const newPlace = buildPlaceFromWiki(seed, pg);
      places.push(newPlace);
      return newPlace;
    });

    updatePlaceCountUI();
    updateProvinceOptions();
    renderPlaceCards(searchCards, "place-list", false);
    statusEl.textContent = `พบผลการค้นหาจากอินเทอร์เน็ต ${searchCards.length} แห่งสำหรับ "${query}" (คลิกเพื่อดูรายละเอียดและแผนที่ได้ทันที)`;
  } catch (err) {
    const localMatches = places.filter(
      (p) => p.name.includes(query) || p.province.includes(query) || p.description.includes(query)
    );
    renderPlaceCards(localMatches, "place-list", false);
    statusEl.textContent = `ไม่สามารถค้นหาออนไลน์ได้ในขณะนี้ แสดงผลการค้นหาในระบบ (${localMatches.length} แห่ง)`;
  }
}

function clearOnlineSearch() {
  activeOnlineSearch = false;
  const input = document.getElementById("online-search-input");
  const clearBtn = document.getElementById("online-clear-btn");
  const statusEl = document.getElementById("online-status");
  if (input) input.value = "";
  if (clearBtn) clearBtn.hidden = true;
  if (statusEl) statusEl.textContent = "";
  refreshHomeGrid();
}

function inferRegionFromText(text) {
  if (/เชียงใหม่|เชียงราย|น่าน|แม่ฮ่องสอน|ลำปาง|ตาก|เพชรบูรณ์|ภาคเหนือ/.test(text)) return "เหนือ";
  if (/กระบี่|ภูเก็ต|พังงา|สุราษฎร์|สตูล|ตรัง|สงขลา|ภาคใต้|อันดามัน/.test(text)) return "ใต้";
  if (/เลย|นครราชสีมา|อุบลราชธานี|ชัยภูมิ|ขอนแก่น|อุดรธานี|อีสาน|ตะวันออกเฉียงเหนือ/.test(text)) return "อีสาน";
  return "กลาง";
}

function inferProvinceFromText(text) {
  const match = text.match(/จังหวัด([ก-๙]+)/);
  return match ? match[1] : "ประเทศไทย";
}

function updatePlaceCountUI() {
  const countEl = document.getElementById("place-count");
  if (countEl) {
    countEl.textContent = `${places.length} แห่ง`;
  }
}

function updateLoadMoreButton() {
  const btn = document.getElementById("load-more-btn");
  if (!btn) return;
  const remaining = INTERNET_PLACE_SEEDS.length - loadedSeedOffset;
  if (remaining <= 0) {
    btn.disabled = true;
    btn.textContent = `โหลดครบทั้ง ${places.length} แห่งแล้ว (สามารถค้นหาชื่อสถานที่เพิ่มด้านบนได้)`;
  } else {
    btn.disabled = false;
    btn.textContent = `โหลดสถานที่ท่องเที่ยวเพิ่มจากอินเทอร์เน็ต (+${Math.min(6, remaining)} แห่ง)`;
  }
}

function refreshHomeGrid() {
  const filtered =
    currentHomeCategory === "ทั้งหมด"
      ? places
      : places.filter((p) => p.type === currentHomeCategory);
  renderPlaceCards(filtered, "place-list", false);
}

// ---------------- 4. สร้างการ์ดสถานที่ท่องเที่ยว (รวมรูปสถานที่ + ที่พัก + ร้านอาหาร) ----------------
function renderPlaceCards(list, containerId, showAiReason = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!list.length) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = list
    .map((place) => {
      const stay = place.nearby.find((item) => item.category === "ที่พัก") || place.nearby[0];
      const food = place.nearby.find((item) => item.category === "ร้านอาหาร") || place.nearby[1];
      const fallback = FALLBACK_IMAGES[place.type] || FALLBACK_IMAGES["ภูเขา"];
      const safeFallback = place.fallbackImage || fallback.place;

      return `
        <article class="place-card" onclick="openDetail(${place.id})" tabindex="0" role="button"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openDetail(${place.id});}">
          <div class="card-cover">
            <img src="${place.image}" alt="${escapeHtml(place.name)}" loading="lazy"
              onerror="this.onerror=null;this.src='${safeFallback}';">
            <span class="card-badge">${escapeHtml(place.type)} · ภาค${escapeHtml(place.region)}</span>
            ${place.sourceLabel ? `<span class="card-source-tag">${escapeHtml(place.sourceLabel)}</span>` : ""}
          </div>
          <div class="card-body">
            <div class="card-top-meta">
              <span>จ.${escapeHtml(place.province)}</span>
              <span class="rating-inline">${ICONS.star} ${place.placeScore.toFixed(1)}</span>
            </div>
            <h3 class="card-title">${escapeHtml(place.name)}</h3>
            <p class="card-desc">${escapeHtml(place.summary)}</p>

            ${
              showAiReason
                ? `<div class="ai-reason-box">
                    <strong>เหตุผลที่แนะนำ:</strong> ${escapeHtml(place.aiReason)}
                    ${place.itineraryTip ? `<span class="ai-tip-line">คำแนะนำทริป: ${escapeHtml(place.itineraryTip)}</span>` : ""}
                  </div>`
                : ""
            }

            <div class="card-nearby-strip">
              <div class="nearby-mini">
                <img src="${stay.image}" alt="${escapeHtml(stay.name)}" loading="lazy"
                  onerror="this.onerror=null;this.src='${fallback.hotel}';">
                <div class="nearby-mini-text">
                  <span class="nearby-mini-label">ที่พักแนะนำ</span>
                  <span class="nearby-mini-name">${escapeHtml(stay.name)}</span>
                </div>
              </div>
              <div class="nearby-mini">
                <img src="${food.image}" alt="${escapeHtml(food.name)}" loading="lazy"
                  onerror="this.onerror=null;this.src='${fallback.food}';">
                <div class="nearby-mini-text">
                  <span class="nearby-mini-label">ร้านอาหารใกล้เคียง</span>
                  <span class="nearby-mini-name">${escapeHtml(food.name)}</span>
                </div>
              </div>
            </div>

            <div class="card-footer">
              <span class="price-tag">งบประมาณ <strong>${escapeHtml(place.priceLabel)}</strong></span>
              <span class="card-link-text">ดูรายละเอียด &rarr;</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function filterHomeCategory(category, btnEl) {
  currentHomeCategory = category;
  activeOnlineSearch = false;
  const clearBtn = document.getElementById("online-clear-btn");
  if (clearBtn) clearBtn.hidden = true;

  document.querySelectorAll("#home .category-tabs .tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  if (btnEl) btnEl.classList.add("active");

  refreshHomeGrid();
}

// ---------------- 5. จัดการ Gemini API Key & ระบบ Gemini AI แนะนำสถานที่เที่ยว ----------------
function getConfiguredGeminiKey() {
  return (window.LONGDI_CONFIG?.geminiApiKey || "").trim();
}

function getConfiguredProxyUrl() {
  return (window.LONGDI_CONFIG?.geminiProxyUrl || "").trim();
}

function getStoredGeminiKey() {
  try {
    return (localStorage.getItem(GEMINI_STORAGE_KEY) || "").trim();
  } catch {
    return "";
  }
}

function hasAnyGeminiAuth() {
  return Boolean(getConfiguredProxyUrl() || getConfiguredGeminiKey() || getStoredGeminiKey());
}

function updateGeminiKeyUI() {
  const card = document.getElementById("api-key-card");
  const input = document.getElementById("gemini-api-key");
  const status = document.getElementById("api-key-status");
  const hasSecretConfig = Boolean(getConfiguredProxyUrl() || getConfiguredGeminiKey());

  // หากตั้งค่าคีย์ผ่าน GitHub Secrets (config.js) แล้ว ให้ซ่อนกล่องกรอกคีย์เพื่อความเรียบง่าย
  if (card) {
    card.hidden = hasSecretConfig;
  }

  const key = getStoredGeminiKey();
  if (input && key && !input.value) {
    input.value = key;
  }
  if (status) {
    if (key || hasSecretConfig) {
      status.textContent = `พร้อมใช้งาน (${GEMINI_MODEL})`;
      status.classList.add("connected");
    } else {
      status.textContent = "ยังไม่ได้เชื่อมต่อคีย์";
      status.classList.remove("connected");
    }
  }
}

function saveGeminiKey() {
  const input = document.getElementById("gemini-api-key");
  const key = (input?.value || "").trim();
  if (!key) {
    showToast("กรุณาวาง Gemini API Key ก่อนกดบันทึก");
    return;
  }
  try {
    localStorage.setItem(GEMINI_STORAGE_KEY, key);
  } catch {
    // กรณีเบราว์เซอร์ปิด localStorage
  }
  updateGeminiKeyUI();
  showToast("บันทึก Gemini API Key เรียบร้อยแล้ว");
}

function clearGeminiKey() {
  try {
    localStorage.removeItem(GEMINI_STORAGE_KEY);
  } catch {
    // ignore
  }
  const input = document.getElementById("gemini-api-key");
  if (input) input.value = "";
  updateGeminiKeyUI();
  showToast("ล้าง Gemini API Key ออกจากเบราว์เซอร์แล้ว");
}

function updateProvinceOptions() {
  const region = document.getElementById("filter-region").value;
  const provinceSelect = document.getElementById("filter-province");
  if (!provinceSelect) return;

  const currentValue = provinceSelect.value;
  const source = region ? places.filter((p) => p.region === region) : places;
  const uniqueProvinces = [...new Set(source.map((p) => p.province).filter((p) => p && p !== "ประเทศไทย"))].sort((a, b) =>
    a.localeCompare(b, "th")
  );

  provinceSelect.innerHTML =
    '<option value="">ทุกจังหวัด</option>' +
    uniqueProvinces.map((prov) => `<option value="${prov}">${prov}</option>`).join("");

  if (uniqueProvinces.includes(currentValue)) {
    provinceSelect.value = currentValue;
  }
}

// ดึงภาพสถานที่จริงจาก Thai Wikipedia ให้กับสถานที่ใหม่ที่ Gemini AI แนะนำ
async function fetchWikiPhotoByTitle(title) {
  try {
    const url =
      `https://th.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1` +
      `&generator=search&gsrsearch=${encodeURIComponent(title)}&gsrlimit=1` +
      `&prop=pageimages|coordinates&piprop=thumbnail&pithumbsize=900`;
    // จำกัดเวลารอภาพจาก Wikipedia ไม่ให้การ์ดแสดงช้า (ถ้าเกินเวลาจะใช้ภาพสำรอง)
    const resp = await fetch(url, { signal: AbortSignal.timeout(WIKI_TIMEOUT_MS) });
    if (!resp.ok) return null;
    const data = await resp.json();
    const firstPage = Object.values(data?.query?.pages || {})[0];
    return {
      image: firstPage?.thumbnail?.source || null,
      lat: firstPage?.coordinates?.[0]?.lat || null,
      lng: firstPage?.coordinates?.[0]?.lon || null,
      wikiUrl: firstPage?.title ? `https://th.wikipedia.org/wiki/${encodeURIComponent(firstPage.title)}` : ""
    };
  } catch {
    return null;
  }
}

// เรียก Gemini Interactions REST API ด้วย Gemini API Key ของผู้ใช้
async function callGeminiTravelCurator(apiKey, filters, onProgress) {
  const catalogPreview = places.slice(0, 18).map((p) => ({
    id: p.id,
    name: p.name,
    province: p.province,
    region: p.region,
    type: p.type,
    budgetTier: p.budgetTier
  }));

  const schema = {
    type: "object",
    properties: {
      curatorSummary: {
        type: "string",
        description: "สรุปคำแนะนำภาพรวมภาษาไทย 2-3 ประโยค น้ำเสียงสุภาพ อบอุ่น เป็นธรรมชาติ ไม่ใช้อีโมจิ"
      },
      recommendations: {
        type: "array",
        description: "รายชื่อสถานที่ท่องเที่ยวไทยที่แนะนำ 3 แห่ง",
        items: {
          type: "object",
          properties: {
            matchedPlaceId: {
              type: "integer",
              description: "ใส่ id จากรายการที่มีอยู่หากตรงกัน หรือใส่ 0 หากเป็นสถานที่ใหม่ในไทย"
            },
            name: { type: "string", description: "ชื่อสถานที่ท่องเที่ยวในไทย" },
            province: { type: "string", description: "ชื่อจังหวัด (ไม่ต้องมีคำว่า จังหวัด)" },
            region: { type: "string", description: "ภาค: เหนือ, กลาง, อีสาน หรือ ใต้" },
            type: { type: "string", description: "ประเภทธรรมชาติ: น้ำตก, ทะเล หรือ ภูเขา" },
            priceLabel: { type: "string", description: "งบประมาณเฉลี่ย เช่น 1,500 – 2,500 บาท/วัน" },
            bestSeason: { type: "string", description: "ช่วงเวลาที่เหมาะสมในการไปเที่ยว" },
            summary: { type: "string", description: "คำบรรยายบรรยากาศสั้น 1-2 ประโยค" },
            description: { type: "string", description: "รายละเอียดสถานที่ 2-3 ประโยค" },
            aiReason: { type: "string", description: "เหตุผลเฉพาะบุคคลว่าทำไมเหมาะกับเงื่อนไขของผู้ใช้" },
            itineraryTip: { type: "string", description: "เคล็ดลับการเดินทางหรือช่วงเวลาที่ควรไป 1 ประโยค" },
            lat: { type: "number", description: "ละติจูดโดยประมาณของสถานที่" },
            lng: { type: "number", description: "ลองจิจูดโดยประมาณของสถานที่" },
            stayName: { type: "string", description: "ชื่อที่พักหรือย่านที่พักใกล้เคียงที่แนะนำ" },
            stayPrice: { type: "string", description: "ราคาที่พักโดยประมาณ เช่น ประมาณ 1,600 บาท/คืน" },
            foodName: { type: "string", description: "ชื่อร้านอาหารหรืออาหารพื้นถิ่นใกล้เคียงที่แนะนำ" },
            foodPrice: { type: "string", description: "ราคาอาหารโดยประมาณ เช่น เฉลี่ย 150 – 300 บาท/คน" }
          },
          required: [
            "matchedPlaceId",
            "name",
            "province",
            "region",
            "type",
            "priceLabel",
            "bestSeason",
            "summary",
            "description",
            "aiReason",
            "itineraryTip",
            "lat",
            "lng",
            "stayName",
            "stayPrice",
            "foodName",
            "foodPrice"
          ]
        }
      }
    },
    required: ["curatorSummary", "recommendations"]
  };

  const userPrompt = [
    "ช่วยแนะนำสถานที่ท่องเที่ยวในประเทศไทย 3 แห่ง พร้อมที่พักและร้านอาหารใกล้เคียงตามเงื่อนไขต่อไปนี้:",
    `- ภูมิภาค: ${filters.region || "ไม่จำกัด"}`,
    `- จังหวัด: ${filters.province || "ไม่จำกัด"}`,
    `- บรรยากาศธรรมชาติ: ${filters.natureType || "ไม่จำกัด (น้ำตก/ทะเล/ภูเขา)"}`,
    `- ระดับงบประมาณ: ${filters.budgetLabel || "ไม่จำกัด"}`,
    `- ความต้องการเพิ่มเติม: ${filters.customPrompt || "ไม่มี"}`,
    "",
    "รายการสถานที่ที่มีอยู่ในเว็บไซต์ Long Di (สามารถเลือกจากรายการนี้หรือแนะนำสถานที่จริงแห่งใหม่ในไทยได้):",
    JSON.stringify(catalogPreview)
  ].join("\n");

  const proxyUrl = getConfiguredProxyUrl();
  const endpoint = proxyUrl || GEMINI_API_URL;
  const headers = {
    "Content-Type": "application/json"
  };
  if (!proxyUrl) {
    // หมายเหตุ: ห้ามส่ง header "Api-Revision" จากเบราว์เซอร์ เพราะ Google ไม่อนุญาตใน CORS ทำให้เรียกไม่ได้
    headers["x-goog-api-key"] = apiKey;
  }

  // ลองโมเดลที่เคยตอบสำเร็จล่าสุดก่อน เพื่อไม่ต้องรอโมเดลที่กำลังหนาแน่นซ้ำทุกครั้ง
  let lastGood = "";
  try {
    lastGood = sessionStorage.getItem(GEMINI_LAST_MODEL_KEY) || "";
  } catch {
    // ignore
  }
  const models = GEMINI_MODELS.includes(lastGood) ? [lastGood, ...GEMINI_MODELS.filter((m) => m !== lastGood)] : GEMINI_MODELS;
  let lastError = null;
  for (const [index, model] of models.entries()) {
    try {
      if (index > 0 && typeof onProgress === "function") onProgress(model);
      const data = await requestGeminiOnce(endpoint, headers, model, userPrompt, schema);
      try {
        sessionStorage.setItem(GEMINI_LAST_MODEL_KEY, model);
      } catch {
        // ignore
      }
      return { ...data, usedModel: model };
    } catch (err) {
      lastError = err;
      if (!err.retryable) break;
    }
  }
  throw lastError;
}

// เรียก Gemini หนึ่งครั้งด้วยโมเดลที่กำหนด; ข้อผิดพลาดที่ควรลองโมเดลสำรองจะมี err.retryable = true
async function requestGeminiOnce(endpoint, headers, model, userPrompt, schema) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);
  let response;
  try {
    response = await fetch(endpoint, {
    method: "POST",
    headers,
    signal: controller.signal,
    body: JSON.stringify({
      model,
      system_instruction:
        "คุณคือผู้เชี่ยวชาญด้านการท่องเที่ยวไทยของเว็บไซต์ Long Di เขียนภาษาไทยเรียบหรู เป็นธรรมชาติ กระชับ ไม่ใช้อีโมจิ แนะนำสถานที่จริงในประเทศไทยที่มีพิกัดถูกต้อง",
      input: userPrompt,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema
      }
    })
  });
  } catch (err) {
    const e = new Error(
      err.name === "AbortError" ? "Gemini AI ตอบช้าเกินไป กรุณาลองใหม่อีกครั้ง" : "เชื่อมต่อ Gemini API ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ต"
    );
    e.retryable = err.name === "AbortError";
    throw e;
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    let detail = "";
    try {
      const errJson = await response.json();
      detail = errJson?.error?.message || "";
    } catch {
      // ignore
    }
    const busy = [429, 500, 503].includes(response.status);
    const friendly = {
      400: "Gemini API Key ไม่ถูกต้อง หรือคำขอไม่ถูกต้อง",
      401: "Gemini API Key ไม่ถูกต้อง",
      403: "Gemini API Key นี้ไม่มีสิทธิ์ใช้งาน หรือถูกปิดการใช้งานแล้ว",
      429: "ใช้งานเกินโควตาของ API Key หรือมีผู้ใช้หนาแน่น กรุณารอสักครู่",
      503: "Gemini AI มีผู้ใช้งานหนาแน่นชั่วคราว กรุณาลองใหม่ในอีกสักครู่"
    }[response.status];
    const e = new Error(friendly ? `${friendly} (${detail || response.status})` : detail || `Gemini API ตอบกลับสถานะ ${response.status}`);
    e.retryable = busy;
    throw e;
  }

  const data = await response.json();
  let rawText = data.output_text || "";
  if (!rawText && Array.isArray(data.steps)) {
    const modelSteps = data.steps.filter((s) => s.type === "model_output");
    const lastStep = modelSteps[modelSteps.length - 1];
    if (lastStep && Array.isArray(lastStep.content)) {
      rawText = lastStep.content
        .filter((part) => part.type === "text" && part.text)
        .map((part) => part.text)
        .join("");
    }
  }

  if (!rawText) {
    throw new Error("ไม่พบข้อความตอบกลับจาก Gemini API");
  }
  return JSON.parse(rawText);
}

async function runAIRecommend(isInitialLoad = false) {
  const region = document.getElementById("filter-region").value;
  const province = document.getElementById("filter-province").value;
  const budget = document.getElementById("filter-budget").value;
  const customPrompt = (document.getElementById("ai-custom-prompt")?.value || "").trim();
  const natureInput = document.querySelector('input[name="natureType"]:checked');
  const natureType = natureInput ? natureInput.value : "";

  const budgetMap = {
    low: "สบายกระเป๋า (ไม่เกิน 1,500 บาท/วัน)",
    mid: "สมดุลกำลังดี (1,500 – 3,500 บาท/วัน)",
    high: "พักผ่อนระดับพรีเมียม (3,500 บาทขึ้นไป/วัน)"
  };
  const budgetLabel = budgetMap[budget] || "";

  const summaryBox = document.getElementById("ai-summary");
  const submitBtn = document.getElementById("ai-submit-btn");
  if (summaryBox) summaryBox.classList.remove("error");

  // ตรวจสอบ Gemini API Key จากช่องกรอก, localStorage หรือ config.js (GitHub Secrets)
  const inputKey = (document.getElementById("gemini-api-key")?.value || "").trim();
  const apiKey = inputKey || getStoredGeminiKey() || getConfiguredGeminiKey();
  const proxyUrl = getConfiguredProxyUrl();

  // หากเป็นการโหลดหน้าครั้งแรกยังไม่ต้องเรียกเสียโควตา API ให้แสดงรายการคัดกรองเบื้องต้นก่อน
  if (!isInitialLoad && (apiKey || proxyUrl)) {
    if (inputKey && inputKey !== getStoredGeminiKey()) {
      try {
        localStorage.setItem(GEMINI_STORAGE_KEY, inputKey);
      } catch {
        // ignore
      }
      updateGeminiKeyUI();
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Gemini AI กำลังวิเคราะห์เส้นทาง...";
    }
    // แสดงความคืบหน้าพร้อมจับเวลา ให้ผู้ใช้รู้ว่าระบบยังทำงานอยู่
    const startedAt = Date.now();
    let progressNote = "กำลังวิเคราะห์สไตล์และค้นหาที่พักพร้อมร้านอาหารใกล้เคียงที่ตรงกับความต้องการของคุณ";
    const renderProgress = () => {
      if (!summaryBox) return;
      const secs = Math.round((Date.now() - startedAt) / 1000);
      summaryBox.innerHTML =
        `<strong>Gemini AI กำลังคัดสรรสถานที่ท่องเที่ยว:</strong> ${escapeHtml(progressNote)}... ` +
        `<span class="ai-progress-time">(${secs} วินาที)</span>`;
    };
    renderProgress();
    const progressTimer = setInterval(renderProgress, 1000);

    try {
      const aiData = await callGeminiTravelCurator(apiKey, {
        region,
        province,
        natureType,
        budgetLabel,
        customPrompt
      }, (model) => {
        progressNote = `ระบบหลักมีผู้ใช้หนาแน่น กำลังสลับไปใช้ ${model}`;
        renderProgress();
      });
      clearInterval(progressTimer);
      if (summaryBox) {
        summaryBox.innerHTML = `<strong>Gemini AI คัดสรรเสร็จแล้ว:</strong> กำลังโหลดภาพสถานที่...`;
      }

      const curatedCards = await Promise.all(
        (aiData.recommendations || []).map(async (rec) => {
          const existing =
            places.find((p) => p.id === rec.matchedPlaceId) ||
            places.find((p) => p.name === rec.name);

          if (existing) {
            return {
              ...existing,
              aiReason: rec.aiReason || existing.aiReason,
              itineraryTip: rec.itineraryTip || ""
            };
          }

          const type = ["น้ำตก", "ทะเล", "ภูเขา"].includes(rec.type) ? rec.type : "ภูเขา";
          const fallback = FALLBACK_IMAGES[type];
          const wikiInfo = await fetchWikiPhotoByTitle(rec.name);
          const lat = wikiInfo?.lat || rec.lat || 13.7563;
          const lng = wikiInfo?.lng || rec.lng || 100.5018;

          const aiPlace = {
            id: nextPlaceId++,
            name: rec.name,
            region: rec.region || region || "กลาง",
            province: rec.province || province || "ประเทศไทย",
            type,
            budgetTier: budget || "mid",
            priceLabel: rec.priceLabel || "1,800 – 3,000 บาท/วัน",
            entryFee: "ตรวจสอบค่าธรรมเนียมหน้าพื้นที่",
            bestSeason: rec.bestSeason || "พฤศจิกายน – กุมภาพันธ์",
            placeScore: 4.8,
            hotelScore: 4.7,
            foodScore: 4.7,
            lat,
            lng,
            image: wikiInfo?.image || fallback.place,
            fallbackImage: fallback.place,
            sourceLabel: "แนะนำโดย Gemini AI",
            wikiUrl: wikiInfo?.wikiUrl || "",
            summary: rec.summary,
            description: rec.description || rec.summary,
            aiReason: rec.aiReason,
            itineraryTip: rec.itineraryTip || "",
            reelCaption: rec.summary,
            likes: 180,
            liked: false,
            comments: [
              { author: "Gemini Travel Curator", text: rec.itineraryTip || rec.aiReason }
            ],
            nearby: [
              {
                category: "ที่พัก",
                name: rec.stayName || `ที่พักแนะนำใกล้ ${rec.name}`,
                rating: 4.7,
                distance: "บริเวณใกล้เคียง",
                price: rec.stayPrice || "ประมาณ 1,800 บาท/คืน",
                lat: lat + 0.01,
                lng: lng - 0.01,
                image: fallback.hotel
              },
              {
                category: "ร้านอาหาร",
                name: rec.foodName || `ร้านอาหารท้องถิ่นใกล้ ${rec.name}`,
                rating: 4.7,
                distance: "บริเวณใกล้เคียง",
                price: rec.foodPrice || "เฉลี่ย 180 – 350 บาท/คน",
                lat: lat - 0.008,
                lng: lng + 0.008,
                image: fallback.food
              }
            ]
          };

          places.push(aiPlace);
          return aiPlace;
        })
      );

      updatePlaceCountUI();
      updateProvinceOptions();
      summaryBox.innerHTML = `
        <strong>คำแนะนำจาก Gemini AI (${escapeHtml(aiData.usedModel || GEMINI_MODEL)}):</strong>
        ${escapeHtml(aiData.curatorSummary || "คัดสรรสถานที่ท่องเที่ยวที่ลงตัวกับสไตล์ของคุณเรียบร้อยแล้ว")}
      `;
      renderPlaceCards(curatedCards, "ai-result", true);
      return;
    } catch (err) {
      if (summaryBox) {
        summaryBox.classList.add("error");
        summaryBox.innerHTML = `
          <strong>ไม่สามารถเชื่อมต่อ Gemini AI ได้:</strong> ${escapeHtml(err.message)}
          <br>${err.retryable ? "" : "กรุณาตรวจสอบ Gemini API Key ด้านบน "}(ระบบแสดงผลการคัดกรองเบื้องต้นแทนชั่วคราว)
        `;
      }
      renderLocalFilterResults(region, province, budget, natureType, false);
      return;
    } finally {
      clearInterval(progressTimer);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "ให้ Gemini AI แนะนำสถานที่เที่ยว";
      }
    }
  }

  // โหมดคัดกรองเบื้องต้นเมื่อยังไม่ได้ใส่ Gemini API Key หรือเพิ่งเปิดหน้า
  renderLocalFilterResults(region, province, budget, natureType, true, isInitialLoad);
}

function renderLocalFilterResults(region, province, budget, natureType, updateSummary = true, isInitialLoad = false) {
  const matches = places.filter((p) => {
    return (
      (!region || p.region === region) &&
      (!province || p.province === province) &&
      (!budget || p.budgetTier === budget) &&
      (!natureType || p.type === natureType)
    );
  });

  const summaryBox = document.getElementById("ai-summary");
  const criteriaParts = [];
  if (region) criteriaParts.push(`ภาค${region}`);
  if (province) criteriaParts.push(`จังหวัด${province}`);
  if (natureType) criteriaParts.push(`บรรยากาศ${natureType}`);
  if (budget === "low") criteriaParts.push("งบสบายกระเป๋า");
  if (budget === "mid") criteriaParts.push("งบสมดุลกำลังดี");
  if (budget === "high") criteriaParts.push("พักผ่อนระดับพรีเมียม");
  const criteriaText = criteriaParts.length ? criteriaParts.join(" · ") : "ทุกสไตล์การเดินทาง";

  const keyHint = !hasAnyGeminiAuth() && !isInitialLoad
    ? " — ใส่ Gemini API Key ด้านบนเพื่อให้ AI วิเคราะห์และแนะนำสถานที่ใหม่ทั่วไทยได้ละเอียดยิ่งขึ้น"
    : "";

  if (matches.length > 0) {
    if (updateSummary && summaryBox) {
      summaryBox.innerHTML = `
        <strong>ผลการคัดกรองเบื้องต้น (${matches.length} แห่ง):</strong>
        สำหรับเงื่อนไข <em>${escapeHtml(criteriaText)}</em>${escapeHtml(keyHint)}
      `;
    }
    renderPlaceCards(matches, "ai-result", true);
  } else {
    const fallback = places
      .filter((p) => (!natureType || p.type === natureType) || (!region || p.region === region))
      .slice(0, 3);
    const fallbackList = fallback.length ? fallback : places.slice(0, 3);
    if (updateSummary && summaryBox) {
      summaryBox.innerHTML = `
        <strong>ยังไม่พบสถานที่ที่ตรงกับทุกเงื่อนไขพร้อมกัน:</strong>
        สำหรับ <em>${escapeHtml(criteriaText)}</em> จึงแสดง <strong>${fallbackList.length} จุดหมายใกล้เคียง</strong>${escapeHtml(keyHint)}
      `;
    }
    renderPlaceCards(fallbackList, "ai-result", true);
  }
}

function resetAIFilter() {
  document.getElementById("filter-region").value = "";
  updateProvinceOptions();
  document.getElementById("filter-province").value = "";
  document.getElementById("filter-budget").value = "";
  const promptEl = document.getElementById("ai-custom-prompt");
  if (promptEl) promptEl.value = "";
  const allChip = document.querySelector('input[name="natureType"][value=""]');
  if (allChip) allChip.checked = true;
  runAIRecommend(true);
}

// แสดงสัญลักษณ์ดาวตามคะแนน (เช่น ★★★★★ 4.9)
function renderStars(score) {
  return score >= 4.8 ? "★★★★★" : "★★★★☆";
}

// ---------------- 6. หน้ารายละเอียด + แผนที่ Google Maps + ที่พัก/ร้านอาหารใกล้เคียง ----------------
function openDetail(placeId) {
  const place = places.find((p) => p.id === placeId);
  if (!place) return;
  currentDetailPlace = place;

  const container = document.getElementById("detail-content");
  const stayItem = place.nearby.find((n) => n.category === "ที่พัก") || place.nearby[0];
  const foodItem = place.nearby.find((n) => n.category === "ร้านอาหาร") || place.nearby[1];
  const fallback = FALLBACK_IMAGES[place.type] || FALLBACK_IMAGES["ภูเขา"];
  const safeFallback = place.fallbackImage || fallback.place;

  container.innerHTML = `
    <div class="detail-hero">
      <div class="detail-photo">
        <img src="${place.image}" alt="${escapeHtml(place.name)}"
          onerror="this.onerror=null;this.src='${safeFallback}';">
      </div>
      <div class="detail-summary">
        <span class="detail-meta-pill">${escapeHtml(place.type)} · ภาค${escapeHtml(place.region)} · จ.${escapeHtml(place.province)}</span>
        <h1>${escapeHtml(place.name)}</h1>
        <p class="detail-desc">${escapeHtml(place.description)}</p>

        <div class="detail-facts">
          <div>
            <span class="fact-label">งบประมาณโดยเฉลี่ย</span>
            <span class="fact-value">${escapeHtml(place.priceLabel)}</span>
          </div>
          <div>
            <span class="fact-label">ค่าธรรมเนียมเข้าชม</span>
            <span class="fact-value">${escapeHtml(place.entryFee)}</span>
          </div>
          <div>
            <span class="fact-label">ช่วงเวลาแนะนำ</span>
            <span class="fact-value">${escapeHtml(place.bestSeason)}</span>
          </div>
          <div>
            <span class="fact-label">ที่ตั้ง</span>
            <span class="fact-value">จังหวัด${escapeHtml(place.province)}</span>
          </div>
        </div>

        <div class="rating-breakdown">
          <div class="rating-box">
            <span class="rating-box-label">ความนิยมสถานที่</span>
            <span class="rating-box-score">${renderStars(place.placeScore)} ${place.placeScore.toFixed(1)}</span>
          </div>
          <div class="rating-box">
            <span class="rating-box-label">คะแนนที่พักใกล้เคียง</span>
            <span class="rating-box-score">${renderStars(place.hotelScore)} ${place.hotelScore.toFixed(1)}</span>
          </div>
          <div class="rating-box">
            <span class="rating-box-label">คะแนนร้านอาหาร</span>
            <span class="rating-box-score">${renderStars(place.foodScore)} ${place.foodScore.toFixed(1)}</span>
          </div>
        </div>

        ${
          place.wikiUrl
            ? `<a class="wiki-ext-link" href="${place.wikiUrl}" target="_blank" rel="noopener noreferrer">อ่านข้อมูลเพิ่มเติมบน Wikipedia &nearr;</a>`
            : ""
        }
      </div>
    </div>

    <!-- ส่วนที่ 5: ที่พักและร้านอาหารใกล้เคียง (เลื่อนซ้าย-ขวาได้) -->
    <div class="detail-block">
      <div class="section-header">
        <div>
          <p class="eyebrow">NEARBY STAY &amp; DINING</p>
          <h2>ที่พักและร้านอาหารแนะนำใกล้เคียง</h2>
        </div>
        <div class="category-tabs">
          <button type="button" class="tab-btn active" onclick="filterNearby('ทั้งหมด', this)">ทั้งหมด</button>
          <button type="button" class="tab-btn" onclick="filterNearby('ที่พัก', this)">ที่พักยอดนิยม</button>
          <button type="button" class="tab-btn" onclick="filterNearby('ร้านอาหาร', this)">ร้านอาหารยอดนิยม</button>
        </div>
      </div>

      <div id="nearby-list" class="nearby-scroll"></div>
    </div>

    <!-- ส่วนที่ 4: แผนที่ปักหมุดและเส้นทางเดินทาง -->
    <div class="detail-block">
      <div class="section-header">
        <div>
          <p class="eyebrow">MAP &amp; DIRECTIONS</p>
          <h2>แผนที่และจุดปักหมุดใกล้เคียง</h2>
        </div>
        <a class="btn btn-outline btn-sm"
          href="https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}"
          target="_blank" rel="noopener noreferrer">
          เปิดเส้นทางนำทางใน Google Maps &nearr;
        </a>
      </div>

      <div class="map-panel">
        <div class="map-controls">
          <div class="map-pins">
            <button type="button" class="tab-btn active"
              onclick="focusMap(${place.lat}, ${place.lng}, '${escapeHtml(place.name)}', this)">
              หมุดสถานที่เที่ยว
            </button>
            <button type="button" class="tab-btn"
              onclick="focusMap(${stayItem.lat}, ${stayItem.lng}, '${escapeHtml(stayItem.name)}', this)">
              หมุดที่พัก: ${escapeHtml(stayItem.name)}
            </button>
            <button type="button" class="tab-btn"
              onclick="focusMap(${foodItem.lat}, ${foodItem.lng}, '${escapeHtml(foodItem.name)}', this)">
              หมุดร้านอาหาร: ${escapeHtml(foodItem.name)}
            </button>
          </div>
        </div>
        <div class="map-frame-wrap">
          <iframe
            id="detail-map-frame"
            class="map-frame"
            title="แผนที่ ${escapeHtml(place.name)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=${place.lat},${place.lng}&z=13&output=embed">
          </iframe>
        </div>
        <p id="map-caption" class="map-caption">กำลังแสดงหมุด: ${escapeHtml(place.name)} (จ.${escapeHtml(place.province)})</p>
      </div>
    </div>
  `;

  renderNearbyCards("ทั้งหมด");
  showPage("detail");
}

function renderNearbyCards(filterType) {
  const listEl = document.getElementById("nearby-list");
  if (!listEl || !currentDetailPlace) return;

  const fallback = FALLBACK_IMAGES[currentDetailPlace.type] || FALLBACK_IMAGES["ภูเขา"];
  const items =
    filterType === "ทั้งหมด"
      ? currentDetailPlace.nearby
      : currentDetailPlace.nearby.filter((n) => n.category === filterType);

  listEl.innerHTML = items
    .map(
      (item) => `
      <article class="nearby-card">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy"
          onerror="this.onerror=null;this.src='${item.category === "ที่พัก" ? fallback.hotel : fallback.food}';">
        <div class="nearby-card-body">
          <span class="nearby-type">${escapeHtml(item.category)} · คะแนน ${item.rating.toFixed(1)}</span>
          <h4>${escapeHtml(item.name)}</h4>
          <p class="nearby-card-meta">${escapeHtml(item.distance)} · ${escapeHtml(item.price)}</p>
          <button type="button" class="btn btn-outline btn-sm"
            onclick="focusMap(${item.lat}, ${item.lng}, '${escapeHtml(item.name)}', null)">
            ปักหมุดบนแผนที่
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function filterNearby(type, btnEl) {
  const parent = btnEl ? btnEl.parentElement : null;
  if (parent) {
    parent.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  renderNearbyCards(type);
}

function focusMap(lat, lng, label, btnEl) {
  const frame = document.getElementById("detail-map-frame");
  const caption = document.getElementById("map-caption");
  if (frame) {
    frame.src = `https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`;
  }
  if (caption) {
    caption.textContent = `กำลังแสดงหมุด: ${label}`;
  }
  if (btnEl) {
    const parent = btnEl.parentElement;
    parent.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btnEl.classList.add("active");
  } else {
    document.querySelector(".map-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function goBackFromDetail() {
  showPage(lastListPage || "home");
}

// ---------------- 7. หน้าคลิป Reel (เลื่อนแนวตั้ง + กดถูกใจ + ความคิดเห็น + แชร์) ----------------
function renderReels() {
  const container = document.getElementById("reel-container");
  if (!container) return;

  container.innerHTML = places
    .slice(0, 12)
    .map((place) => {
      const fallback = FALLBACK_IMAGES[place.type] || FALLBACK_IMAGES["ภูเขา"];
      const safeFallback = place.fallbackImage || fallback.place;
      return `
      <article class="reel-item">
        <img src="${place.image}" alt="${escapeHtml(place.name)}" class="reel-bg" loading="lazy"
          onerror="this.onerror=null;this.src='${safeFallback}';">
        <div class="reel-shade"></div>

        <div class="reel-content">
          <span class="reel-location">จ.${escapeHtml(place.province)} · ${escapeHtml(place.type)}</span>
          <h3>${escapeHtml(place.name)}</h3>
          <p class="reel-caption">${escapeHtml(place.reelCaption)}</p>
          <button type="button" class="btn btn-ghost-light btn-sm" onclick="openDetail(${place.id})">
            ดูรายละเอียดทริปนี้ &rarr;
          </button>
        </div>

        <div class="reel-actions">
          <button type="button" class="reel-action-btn ${place.liked ? "liked" : ""}"
            id="like-btn-${place.id}" onclick="toggleLike(${place.id})" aria-label="ถูกใจสถานที่นี้">
            <span class="reel-icon-circle">${ICONS.heart}</span>
            <span id="like-count-${place.id}">${place.likes}</span>
          </button>

          <button type="button" class="reel-action-btn"
            onclick="openComments(${place.id})" aria-label="แสดงความคิดเห็น">
            <span class="reel-icon-circle">${ICONS.comment}</span>
            <span id="comment-count-${place.id}">${place.comments.length}</span>
          </button>

          <button type="button" class="reel-action-btn"
            onclick="sharePlace(${place.id})" aria-label="แชร์สถานที่นี้">
            <span class="reel-icon-circle">${ICONS.share}</span>
            <span>แชร์</span>
          </button>
        </div>
      </article>
    `;
    })
    .join("");
}

function toggleLike(placeId) {
  const place = places.find((p) => p.id === placeId);
  if (!place) return;

  place.liked = !place.liked;
  place.likes += place.liked ? 1 : -1;

  const btn = document.getElementById(`like-btn-${placeId}`);
  const countEl = document.getElementById(`like-count-${placeId}`);
  if (btn) btn.classList.toggle("liked", place.liked);
  if (countEl) countEl.textContent = place.likes;
}

function openComments(placeId) {
  const place = places.find((p) => p.id === placeId);
  if (!place) return;
  activeCommentPlaceId = placeId;

  document.getElementById("comment-title").textContent = `ความคิดเห็น · ${place.name}`;
  renderCommentList(place);
  document.getElementById("comment-modal").hidden = false;
}

function renderCommentList(place) {
  const listEl = document.getElementById("comment-list");
  listEl.innerHTML = place.comments
    .map(
      (c) => `
      <div class="comment-row">
        <div class="comment-author">${escapeHtml(c.author)}</div>
        <div>${escapeHtml(c.text)}</div>
      </div>
    `
    )
    .join("");
}

function closeComments() {
  document.getElementById("comment-modal").hidden = true;
  activeCommentPlaceId = null;
}

function submitComment(event) {
  event.preventDefault();
  if (activeCommentPlaceId === null) return;

  const input = document.getElementById("comment-input");
  const text = input.value.trim();
  if (!text) return;

  const place = places.find((p) => p.id === activeCommentPlaceId);
  if (!place) return;

  place.comments.push({ author: "ผู้เยี่ยมชม Long Di", text });
  input.value = "";
  renderCommentList(place);

  const countEl = document.getElementById(`comment-count-${place.id}`);
  if (countEl) countEl.textContent = place.comments.length;
}

function sharePlace(placeId) {
  const place = places.find((p) => p.id === placeId);
  if (!place) return;

  const shareText = `แนะนำที่เที่ยวจาก Long Di: ${place.name} จ.${place.province}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText).catch(() => {});
  }
  showToast(`คัดลอกข้อมูลแนะนำ "${place.name}" แล้ว`);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

// ---------------- 8. ฟอร์มหน้าติดต่อเรา ----------------
function submitContact(event) {
  event.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const topic = document.getElementById("contact-topic").value;
  const feedback = document.getElementById("contact-feedback");

  feedback.textContent = `ขอบคุณคุณ ${name} ระบบได้รับข้อความในหัวข้อ "${topic}" เรียบร้อยแล้ว ทีมงานจะติดต่อกลับทางอีเมลโดยเร็วที่สุด`;
  feedback.hidden = false;
  event.target.reset();
}

// ---------------- 9. เริ่มต้นการทำงานเมื่อโหลดหน้าเว็บ ----------------
document.addEventListener("DOMContentLoaded", () => {
  updatePlaceCountUI();
  updateLoadMoreButton();
  updateGeminiKeyUI();
  renderPlaceCards(places, "place-list", false);
  updateProvinceOptions();
  runAIRecommend(true);
  renderReels();

  // ดึงชุดสถานที่ท่องเที่ยวเพิ่มเติมชุดแรกจากอินเทอร์เน็ตให้อัตโนมัติ (เพิ่มจาก 6 เป็น 12 แห่ง)
  loadMoreInternetPlaces(6);
});
