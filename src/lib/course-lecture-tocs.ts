// Lecture titles and exact YouTube video IDs, verified against both language playlists.
export type CourseLecture = { title: string; video?: string; index?: number };
export const courseLectureTocs: Record<"ko" | "th" | "en", Record<string, CourseLecture[]>> = {
  "ko": {
    "gospel-renewed-life": [
      {
        "title": "1. 마음의 눈이 밝아 질 때",
        "video": "FPQKy06-k74",
        "index": 0
      },
      {
        "title": "2. 누구의 나라를 위해 사는가",
        "video": "r78YPSmddg4",
        "index": 1
      },
      {
        "title": "3. 우리를 끌고 가는 세 가지 힘",
        "video": "-Sma9v7OrKA",
        "index": 2
      },
      {
        "title": "4. 메시아의 승리: 영적 시선의 전환",
        "video": "uRpZ24cQBBI",
        "index": 3
      },
      {
        "title": "5. 복음의 두 기둥: 칭의와 성화",
        "video": "8M3TTI85X3s",
        "index": 4
      },
      {
        "title": "6. 성령의 임재와 영적 싸움",
        "video": "sOeCA3MINZM",
        "index": 5
      },
      {
        "title": "7A. 공동체 부흥의 원동력",
        "video": "I9ogEwgd6R8",
        "index": 7
      },
      {
        "title": "7B. 복음은 당신에게서 멈추지 않는다",
        "video": "djKp8KRmk-Y",
        "index": 6
      }
    ],
    "gospel-booklet": [
      {
        "title": "1. 복음이란 무엇인가",
        "video": "PsacanW096I",
        "index": 0
      },
      {
        "title": "2. 하나님이 정말로 있나요",
        "video": "taRYCemIzzo",
        "index": 1
      },
      {
        "title": "3. 칭의와 거듭남",
        "video": "g73UeYYPWEU",
        "index": 2
      },
      {
        "title": "4. 교회에 처음 나오신 분들을 위하여",
        "video": "OPuuF-XZt10",
        "index": 3
      },
      {
        "title": "5. 개혁신앙이란 무엇인가",
        "video": "YB6fdpw-ZDY",
        "index": 4
      },
      {
        "title": "6. 성화와 죄죽임",
        "video": "jRjDL05hs0I",
        "index": 5
      },
      {
        "title": "7. 선교와 선교사",
        "video": "Wh5wmYc3n84",
        "index": 6
      }
    ],
    "faith-basics": [
      {
        "title": "1과 하나님은 누구십니까",
        "video": "x48ODlQ1bho",
        "index": 0
      },
      {
        "title": "2과 성경은 무엇입니까",
        "video": "VKqRfmprbnY",
        "index": 1
      },
      {
        "title": "3과 하나님은 삼위일체이십니다",
        "video": "1u3ahxJK-y4",
        "index": 2
      },
      {
        "title": "4과 하나님은 모든 것을 창조하셨습니다",
        "video": "HVLI0JMUpss",
        "index": 3
      },
      {
        "title": "5과 사람은 하나님의 형상대로 창조되었습니다",
        "video": "81b3SnybStg",
        "index": 4
      },
      {
        "title": "6과 하나님은 모든 것을 돌보시고 다스리십니다",
        "video": "rJh33zfeoBg",
        "index": 5
      },
      {
        "title": "7과 죄는 어떻게 세상에 들어왔습니까",
        "video": "VmVQPt0WvCE",
        "index": 6
      },
      {
        "title": "8과 죄란 무엇입니까",
        "video": "DLPn1GXj5RE",
        "index": 7
      },
      {
        "title": "9과 죄는 사람을 어떻게 만들었나",
        "video": "te9ZRBspVhg",
        "index": 8
      },
      {
        "title": "10과 사람은 스스로 구원할 수 있습니까",
        "video": "Ir4nGRwTJ3o",
        "index": 9
      },
      {
        "title": "11과 하나님은 죄인에게 구원을 약속하셨습니다",
        "video": "epGlacYmfGQ",
        "index": 10
      },
      {
        "title": "12과 하나님은 언약으로 자기 백성을 붙드십니다",
        "video": "CnmAMRnk68U",
        "index": 11
      },
      {
        "title": "13과 예수 그리스도는 누구십니까",
        "video": "0bQk7BOeEVs",
        "index": 12
      },
      {
        "title": "14과 예수님은 참 하나님이십니다",
        "video": "x7FqV7-rmPI",
        "index": 13
      },
      {
        "title": "15과 예수님은 참 사람이십니다",
        "video": "kB3LYpAQZZY",
        "index": 14
      },
      {
        "title": "16과 예수님은 죄인을 위해 죽으셨습니다",
        "video": "uiYODyHDetw",
        "index": 15
      },
      {
        "title": "17과 예수님은 살아나셨습니다",
        "video": "2SEJscmlN8g",
        "index": 16
      },
      {
        "title": "18과 예수님은 하늘에 오르셨고 다시 오십니다",
        "video": "EYPljqfYnDQ",
        "index": 17
      },
      {
        "title": "19과 구원은 하나님의 은혜입니다",
        "video": "dCKwEp7tJP0",
        "index": 18
      },
      {
        "title": "20과 하나님은 자기 백성을 택하셨습니다",
        "video": "9A4QKPaoz-o",
        "index": 19
      },
      {
        "title": "21과 하나님은 우리를 부르시고 거듭나게 하십니다",
        "video": "5j-czOiLOoA",
        "index": 20
      },
      {
        "title": "22과 회개와 믿음은 무엇입니까",
        "video": "TjfbavAW-OE",
        "index": 21
      },
      {
        "title": "23과 칭의: 하나님은 우리를 의롭다 하십니다",
        "video": "bKwFGFIX_R8",
        "index": 22
      },
      {
        "title": "24과 양자, 성화: 하나님은 우리를 자녀 삼으시고 거룩하게 하십니다",
        "video": "zokqN2yQGv8",
        "index": 23
      },
      {
        "title": "25과 성령님은 우리 안에서 일하십니다",
        "video": "60iQc9zaClo",
        "index": 24
      },
      {
        "title": "26과 우리는 하나님께 기도합니다",
        "video": "MzwJM9rSj5Q",
        "index": 25
      },
      {
        "title": "27과 우리는 하나님의 말씀을 읽고 듣습니다",
        "video": "A-fF6F5exco",
        "index": 26
      },
      {
        "title": "28과 우리는 교회로 함께 모입니다",
        "video": "Lvud56sXDWs",
        "index": 27
      },
      {
        "title": "29과 세례와 성찬은 무엇입니까",
        "video": "yNCfqd9QRKs",
        "index": 28
      },
      {
        "title": "30과 우리는 복음을 전하고 이웃을 사랑합니다",
        "video": "smIwONiHIxc",
        "index": 29
      },
      {
        "title": "31과 그리스도인은 죽음 앞에서도 소망이 있습니다",
        "video": "eO3V32Mp20w",
        "index": 30
      },
      {
        "title": "32과 예수 그리스도께서 다시 오십니다",
        "video": "iYwmdjJP9Z8",
        "index": 31
      },
      {
        "title": "33과 죽은 자가 다시 살아납니다",
        "video": "kHfXaMli-Do",
        "index": 32
      },
      {
        "title": "34과 하나님은 세상을 심판하십니다",
        "video": "ENdHPpAMLOU",
        "index": 33
      },
      {
        "title": "35과 하나님은 새 하늘과 새 땅을 주십니다",
        "video": "vyEzFq0yHiU",
        "index": 34
      },
      {
        "title": "36과 우리는 하나님과 영원히 함께 살 것입니다",
        "video": "6vlG8zrVSv4",
        "index": 35
      }
    ],
    "grudem-systematic-theology": [
      {
        "title": "1장 조직신학 개론",
        "video": "1KfJL8VqIJA",
        "index": 0
      },
      {
        "title": "2장 하나님의 말씀",
        "video": "85PLME4QXc0",
        "index": 1
      },
      {
        "title": "3장 정경",
        "video": "WXkBkQn9xzo",
        "index": 2
      },
      {
        "title": "4장 성경의 네 가지 특징: (1) 권위",
        "video": "WdAkghkrBoI",
        "index": 3
      },
      {
        "title": "5장 성경의 무오성",
        "video": "g16qybH2PzE",
        "index": 4
      },
      {
        "title": "6장 성경의 네 가지 특징: (2) 명료성",
        "video": "ZTG6cB0s0Zc",
        "index": 5
      },
      {
        "title": "7장 성경의 네 가지 특징: (3) 필요성",
        "video": "crZS7sLjOBg",
        "index": 6
      },
      {
        "title": "8장 성경의 네 가지 특징: (4) 충분성",
        "video": "UvM9OQgxVzs",
        "index": 7
      },
      {
        "title": "9장 하나님의 존재",
        "video": "FcXoRN9MgX4",
        "index": 8
      },
      {
        "title": "10장 하나님에 대한 인식 가능성",
        "video": "wrkbCc5ej7c",
        "index": 9
      },
      {
        "title": "11장 하나님의 성품: 비공유적 속성",
        "video": "D7HrRe3a8Js",
        "index": 10
      },
      {
        "title": "12장 하나님의 성품: 공유적 속성",
        "video": "KbA79ia-DrU",
        "index": 11
      },
      {
        "title": "13장 하나님의 성품: 공유적 속성",
        "video": "EnGTF3uRWMA",
        "index": 12
      },
      {
        "title": "14장 세 위격으로 존재하는 하나님: 삼위일체",
        "video": "F2JCCvqeT-k",
        "index": 13
      },
      {
        "title": "15장 창조",
        "video": "62vSpG4Wmos",
        "index": 14
      },
      {
        "title": "15장 창조: 신다윈주의 진화론에 대한 과학적 반론",
        "video": "y9G1SzYJTg4",
        "index": 15
      },
      {
        "title": "15장 창조: 우연한 돌연변이의 통계적 불가능성",
        "video": "9yVfXhz9e3A",
        "index": 16
      },
      {
        "title": "15장 창조: 유신진화론에 대한 복음주의적 비판",
        "video": "7oE9OvClGck",
        "index": 17
      },
      {
        "title": "16장 섭리",
        "video": "gIx_a300O3w",
        "index": 18
      },
      {
        "title": "17장 기적",
        "video": "GlvG9TpCRrk",
        "index": 19
      },
      {
        "title": "18장 기도",
        "video": "vLooRDJAFuA",
        "index": 20
      },
      {
        "title": "19장 천사",
        "video": "twejI-z6Uuc",
        "index": 21
      },
      {
        "title": "20장 사탄과 귀신",
        "video": "KIVadVtLFyA",
        "index": 22
      },
      {
        "title": "21장 인간의 창조",
        "video": "JPyFGiM8PX4",
        "index": 23
      },
      {
        "title": "22장 남자와 여자로서 인간",
        "video": "jEjM5Emqmr8",
        "index": 24
      },
      {
        "title": "23장 인간의 본질적 속성",
        "video": "gg3gtWKeNfY",
        "index": 25
      },
      {
        "title": "24장 죄",
        "video": "mRhAosM8MLo",
        "index": 26
      },
      {
        "title": "25장 하나님과 인간 사이의 언약",
        "video": "-8mSZbQKYEA",
        "index": 27
      },
      {
        "title": "26장 그리스도의 위격",
        "video": "qIa3Lmm5Um0",
        "index": 28
      },
      {
        "title": "27장 속죄",
        "video": "Er5fJMOQ_F0",
        "index": 29
      },
      {
        "title": "28장 부활과 승천",
        "video": "CscVJsw-NRo",
        "index": 30
      },
      {
        "title": "29장 그리스도의 직분"
      },
      {
        "title": "30장 성령의 사역"
      },
      {
        "title": "31장 일반 은혜"
      },
      {
        "title": "32장 선택과 유기"
      },
      {
        "title": "33장 복음의 부름과 유효한 부르심"
      },
      {
        "title": "34장 중생"
      },
      {
        "title": "35장 회심"
      },
      {
        "title": "36장 칭의"
      },
      {
        "title": "37장 양자됨"
      },
      {
        "title": "38장 성화"
      },
      {
        "title": "39장 성령 세례와 성령 충만"
      },
      {
        "title": "40장 성도의 견인"
      },
      {
        "title": "41장 죽음과 중간 상태"
      },
      {
        "title": "42장 영화"
      },
      {
        "title": "43장 그리스도와의 연합"
      },
      {
        "title": "44장 교회: 본질, 표지, 목적"
      },
      {
        "title": "45장 교회의 순수성과 통일성"
      },
      {
        "title": "46장 교회의 권세"
      },
      {
        "title": "47장 교회의 정치"
      },
      {
        "title": "48장 교회 내 은혜의 수단"
      },
      {
        "title": "49장 세례"
      },
      {
        "title": "50장 주의 만찬"
      },
      {
        "title": "51장 예배"
      },
      {
        "title": "52장 성령의 은사: (1) 일반적인 물음"
      },
      {
        "title": "53장 성령의 은사: (2) 구체적인 은사"
      },
      {
        "title": "54장 그리스도의 재림"
      },
      {
        "title": "55장 천년왕국"
      },
      {
        "title": "56장 마지막 심판과 영원한 형벌"
      },
      {
        "title": "57장 새 하늘과 새 땅"
      }
    ]
  },
  "th": {
    "gospel-renewed-life": [
      {
        "title": "1. เมื่อตาใจสว่างขึ้น",
        "video": "4K33B_5HMFY",
        "index": 0
      },
      {
        "title": "2. มีชีวิตเพื่ออาณาจักรใคร",
        "video": "_UUN79hTXg4",
        "index": 1
      },
      {
        "title": "3. เนื้อหนัง โลก และซาตาน",
        "video": "VF2V7z5IEJg",
        "index": 2
      },
      {
        "title": "4. ชัยชนะที่แท้จริงของพระคริสต์",
        "video": "UxPlQrRC89E",
        "index": 3
      },
      {
        "title": "5. การเปลี่ยนกระบวนทัศน์: การยอมรับและอิสรภาพ",
        "video": "PTl677hxc00",
        "index": 4
      },
      {
        "title": "6. คุณไม่ได้อยู่ลำพัง",
        "video": "3GHHZ_5prvA",
        "index": 5
      },
      {
        "title": "7. แม่น้ำแห่งพระคุณ",
        "video": "l8nH2njIrro",
        "index": 6
      }
    ],
    "gospel-booklet": [
      {
        "title": "เล่มที่ 1. ข่าวประเสริฐคืออะไร",
        "video": "8b1Ban3IS28",
        "index": 0
      },
      {
        "title": "เล่มที่ 2. พระเจ้ามีจริงหรือ",
        "video": "bbbTIz2xfwk",
        "index": 1
      },
      {
        "title": "เล่มที่ 3. พระคุณเหนือการทำบุญ",
        "video": "lRnX9-_OuJg",
        "index": 2
      },
      {
        "title": "เล่มที่ 4. สำหรับผู้ที่มาโบสถ์เป็นครั้งแรก",
        "video": "5JE6bTyyAS4",
        "index": 3
      },
      {
        "title": "เล่มที่ 5. ความเชื่อปฏิรูปคืออะไร",
        "video": "7up7HuBqXL0",
        "index": 4
      },
      {
        "title": "เล่มที่ 6. การชำระและประหารบาป",
        "video": "R4uPdkNwCcM",
        "index": 5
      },
      {
        "title": "เล่มที่ 7. พันธกิจและมิชชันนารี",
        "video": "MAqfHWhesAI",
        "index": 6
      }
    ],
    "faith-basics": [
      {
        "title": "บทที่ 1 พระเจ้าคือใคร",
        "video": "uO59cj91260",
        "index": 31
      },
      {
        "title": "บทที่ 2 พระคัมภีร์คืออะไร",
        "video": "QRjnCuPFJig",
        "index": 32
      },
      {
        "title": "บทที่ 3 ตรีเอกานุภาพ",
        "video": "jGUSTO3Rj3M",
        "index": 33
      },
      {
        "title": "บทที่ 4 พระเจ้าทรงสร้างทุกสิ่ง",
        "video": "xUdmz1ZGhBM",
        "index": 34
      },
      {
        "title": "บทที่ 5 มนุษย์สะท้อนพระฉายา",
        "video": "IvtaYfOQPAg",
        "index": 35
      },
      {
        "title": "บทที่ 6 พระเจ้าทรงดูแลและปกครองทุกสิ่ง",
        "video": "osjHxQQ3QSo",
        "index": 0
      },
      {
        "title": "บทที่ 7 ความบาปเข้ามาในโลกได้อย่างไร",
        "video": "BxxhY9IWnfw",
        "index": 1
      },
      {
        "title": "บทที่ 8 ความบาปคืออะไร",
        "video": "hEB_THrxFl4",
        "index": 2
      },
      {
        "title": "บทที่ 9 ความบาปทำให้มนุษย์เป็นอย่างไร",
        "video": "Bm8Te6cBwN8",
        "index": 3
      },
      {
        "title": "บทที่ 10 มนุษย์ช่วยตนเองให้รอดได้ไหม",
        "video": "_BGrFo63fxA",
        "index": 4
      },
      {
        "title": "บทที่ 11 พระเจ้าทรงสัญญาความรอดแก่คนบาป",
        "video": "NRgTYu8VoB0",
        "index": 5
      },
      {
        "title": "บทที่ 12 พระเจ้าทรงรักษาประชากรของพระองค์ด้วยพันธสัญญา",
        "video": "GH3iGwGu1BM",
        "index": 6
      },
      {
        "title": "บทที่ 13 พระเยซูคริสต์คือใคร",
        "video": "IjRDD43tGzo",
        "index": 7
      },
      {
        "title": "บทที่ 14 พระเยซูทรงเป็นพระเจ้าแท้",
        "video": "-svy_LMhVwk",
        "index": 8
      },
      {
        "title": "บทที่ 15 พระเยซูทรงเป็นมนุษย์แท้",
        "video": "MP7hyiK11_U",
        "index": 9
      },
      {
        "title": "บทที่ 16 พระเยซูทรงสิ้นพระชนม์เพื่อคนบาป",
        "video": "a1khjqN3nds",
        "index": 10
      },
      {
        "title": "บทที่ 17 พระเยซูทรงเป็นขึ้นจากความตาย",
        "video": "HJGkh9Tlll0",
        "index": 11
      },
      {
        "title": "บทที่ 18 พระเยซูเสด็จขึ้นสู่สวรรค์",
        "video": "QbrMOPYSueY",
        "index": 12
      },
      {
        "title": "บทที่ 19 แนวคิดพระคุณและความรอด",
        "video": "aI9hJY2LtBw",
        "index": 13
      },
      {
        "title": "บทที่ 20 ความรักที่ไม่มีเงื่อนไข",
        "video": "nGwPGD929vQ",
        "index": 14
      },
      {
        "title": "บทที่ 21 พระเจ้าทรงเรียกให้เกิดใหม่",
        "video": "9yv800dVE00",
        "index": 15
      },
      {
        "title": "บทที่ 22 การกลับใจและความเชื่อ",
        "video": "GcxNldBywbo",
        "index": 16
      },
      {
        "title": "บทที่ 23 การประกาศว่าเป็นคนชอบธรรม",
        "video": "sEPNhcQ0sRI",
        "index": 17
      },
      {
        "title": "บทที่ 24 ฐานะบุตรและความบริสุทธิ์",
        "video": "EJjJ7wlg7OA",
        "index": 18
      },
      {
        "title": "บทที่ 25 พระวิญญาณบริสุทธิ์ทำงานในเรา",
        "video": "oeL5g7GGIcs",
        "index": 19
      },
      {
        "title": "บทที่ 26 เราอธิษฐานต่อพระเจ้า",
        "video": "KBO2UsuJyOo",
        "index": 20
      },
      {
        "title": "บทที่ 27 อ่านและฟังพระวจนะ",
        "video": "l98Pq1vz-M8",
        "index": 21
      },
      {
        "title": "บทที่ 28 เรามารวมกันเป็นคริสตจักร",
        "video": "Sib20r_buQQ",
        "index": 22
      },
      {
        "title": "บทที่ 29 บัพติศมาและพิธีมหาสนิทคืออะไร?",
        "video": "UOEjSHykZyo",
        "index": 23
      },
      {
        "title": "บทที่ 30 เราประกาศข่าวประเสริฐและรักเพื่อนบ้าน",
        "video": "hxrF9Qi0NDs",
        "index": 24
      },
      {
        "title": "บทที่ 31 คริสเตียนมีความหวังแม้ต่อหน้าความตาย",
        "video": "7K9T69YAojk",
        "index": 25
      },
      {
        "title": "บทที่ 32 พระเยซูคริสต์จะเสด็จมาอีก",
        "video": "yrTDGhMFa6Y",
        "index": 26
      },
      {
        "title": "บทที่ 33 คนตายจะเป็นขึ้นมาอีก",
        "video": "8zb49N41WEM",
        "index": 27
      },
      {
        "title": "บทที่ 34 พระเจ้าจะทรงพิพากษาโลก",
        "video": "ef6D422Ik70",
        "index": 28
      },
      {
        "title": "บทที่ 35 พระเจ้าจะประทานฟ้าใหม่และแผ่นดินโลกใหม่",
        "video": "huWSr7FWPAE",
        "index": 29
      },
      {
        "title": "บทที่ 36 เราจะอยู่กับพระเจ้าตลอดไป",
        "video": "6C8NFyIzmXw",
        "index": 30
      }
    ],
    "grudem-systematic-theology": [
      {
        "title": "บทที่ 1 บทนำสู่ศาสนศาสตร์ระบบ",
        "video": "8NMmEvWKVUg",
        "index": 0
      },
      {
        "title": "บทที่ 2 พระวจนะของพระเจ้า",
        "video": "DFl-FM9uDXI",
        "index": 1
      },
      {
        "title": "บทที่ 3 สารบบพระคัมภีร์",
        "video": "8ks0IfxUYsM",
        "index": 2
      },
      {
        "title": "บทที่ 4 สิทธิอำนาจของพระคัมภีร์",
        "video": "ueyHFgRSUzs",
        "index": 3
      },
      {
        "title": "บทที่ 5 ความไม่มีข้อผิดพลาดของพระคัมภีร์",
        "video": "7NwVlsokqTw",
        "index": 4
      },
      {
        "title": "บทที่ 6 ความชัดเจนของพระคัมภีร์",
        "video": "CyU1TM9G5ZI",
        "index": 5
      },
      {
        "title": "บทที่ 7 ความจำเป็นของพระคัมภีร์",
        "video": "3yKHFKAmCkQ",
        "index": 6
      },
      {
        "title": "บทที่ 8 ความเพียงพอของพระคัมภีร์",
        "video": "taANsgZyKb4",
        "index": 7
      },
      {
        "title": "บทที่ 9 การดำรงอยู่ของพระเจ้า",
        "video": "DnOrFy3fv0o",
        "index": 8
      },
      {
        "title": "บทที่ 10 การรู้จักพระเจ้า",
        "video": "GfWNXYyOOAc",
        "index": 9
      },
      {
        "title": "บทที่ 11 พระลักษณะที่ไม่ทรงถ่ายทอด",
        "video": "2axF9Q__djI",
        "index": 10
      },
      {
        "title": "บทที่ 12 พระลักษณะที่ทรงถ่ายทอด (1)",
        "video": "KVvfRzoD4Rw",
        "index": 11
      },
      {
        "title": "บทที่ 13 พระลักษณะที่ทรงถ่ายทอด (2)",
        "video": "J3tH86Lmv48",
        "index": 12
      },
      {
        "title": "บทที่ 14 พระตรีเอกานุภาพ",
        "video": "WnQVwohxqq4",
        "index": 13
      },
      {
        "title": "บทที่ 15 การทรงสร้าง",
        "video": "cUPw_PMY6yw",
        "index": 14
      },
      {
        "title": "บทที่ 16 การทรงดูแลและปกครองของพระเจ้า",
        "video": "_IoqMDNA_WA",
        "index": 15
      },
      {
        "title": "บทที่ 17 การอัศจรรย์",
        "video": "7xS605HSS3Q",
        "index": 16
      },
      {
        "title": "บทที่ 18 การอธิษฐาน",
        "video": "nqvBYmhDvW4",
        "index": 17
      },
      {
        "title": "บทที่ 19 ทูตสวรรค์",
        "video": "p39s8Dtof_U",
        "index": 18
      },
      {
        "title": "บทที่ 20 ซาตานและวิญญาณชั่ว",
        "video": "JM1mIACRwtc",
        "index": 19
      },
      {
        "title": "บทที่ 21 การทรงสร้างมนุษย์",
        "video": "69Yu0HOyR3I",
        "index": 20
      },
      {
        "title": "บทที่ 22 มนุษย์ในฐานะชายและหญิง",
        "video": "wu7KIluTNec",
        "index": 21
      },
      {
        "title": "บทที่ 23 องค์ประกอบพื้นฐานของมนุษย์",
        "video": "-8kXO0reHMg",
        "index": 26
      },
      {
        "title": "บทที่ 24 บาป",
        "video": "p6OcgLjtDbU",
        "index": 25
      },
      {
        "title": "บทที่ 25 พันธสัญญาระหว่างพระเจ้ากับมนุษย์",
        "video": "xxCEMUB7xyE",
        "index": 22
      },
      {
        "title": "บทที่ 26 พระบุคคลของพระคริสต์",
        "video": "U05glJZBEKw",
        "index": 23
      },
      {
        "title": "บทที่ 26 เพิ่มเติม: สองพระธรรมชาติของพระเยซู (ภาษาเกาหลี)",
        "video": "eSEnlgK5KYQ",
        "index": 24
      },
      {
        "title": "บทที่ 27 การไถ่บาป"
      },
      {
        "title": "บทที่ 28 การเป็นขึ้นจากตายและการเสด็จขึ้นสู่สวรรค์"
      },
      {
        "title": "บทที่ 29 ตำแหน่งและพระราชกิจของพระคริสต์"
      },
      {
        "title": "บทที่ 30 พระราชกิจของพระวิญญาณบริสุทธิ์"
      },
      {
        "title": "บทที่ 31 พระคุณทั่วไป"
      },
      {
        "title": "บทที่ 32 การทรงเลือกและการไม่ทรงเลือก"
      },
      {
        "title": "บทที่ 33 การทรงเรียกผ่านข่าวประเสริฐและการทรงเรียกที่มีผล"
      },
      {
        "title": "บทที่ 34 การบังเกิดใหม่"
      },
      {
        "title": "บทที่ 35 การกลับใจและความเชื่อ"
      },
      {
        "title": "บทที่ 36 การทรงนับว่าเป็นผู้ชอบธรรม"
      },
      {
        "title": "บทที่ 37 การทรงรับเป็นบุตร"
      },
      {
        "title": "บทที่ 38 การชำระให้บริสุทธิ์"
      },
      {
        "title": "บทที่ 39 บัพติศมาและการเต็มเปี่ยมด้วยพระวิญญาณบริสุทธิ์"
      },
      {
        "title": "บทที่ 40 การทรงรักษาผู้เชื่อให้ยืนหยัด"
      },
      {
        "title": "บทที่ 41 ความตายและสภาวะระหว่างกลาง"
      },
      {
        "title": "บทที่ 42 การได้รับพระสิริ"
      },
      {
        "title": "บทที่ 43 การเป็นหนึ่งเดียวกับพระคริสต์"
      },
      {
        "title": "บทที่ 44 คริสตจักร: ธรรมชาติ เครื่องหมาย และจุดประสงค์"
      },
      {
        "title": "บทที่ 45 ความบริสุทธิ์และความเป็นหนึ่งเดียวของคริสตจักร"
      },
      {
        "title": "บทที่ 46 สิทธิอำนาจของคริสตจักร"
      },
      {
        "title": "บทที่ 47 การปกครองคริสตจักร"
      },
      {
        "title": "บทที่ 48 วิถีทางแห่งพระคุณในคริสตจักร"
      },
      {
        "title": "บทที่ 49 บัพติศมา"
      },
      {
        "title": "บทที่ 50 พิธีมหาสนิท"
      },
      {
        "title": "บทที่ 51 การนมัสการ"
      },
      {
        "title": "บทที่ 52 ของประทานของพระวิญญาณบริสุทธิ์ (1): คำถามทั่วไป"
      },
      {
        "title": "บทที่ 53 ของประทานของพระวิญญาณบริสุทธิ์ (2): ของประทานเฉพาะ"
      },
      {
        "title": "บทที่ 54 การเสด็จกลับมาของพระคริสต์"
      },
      {
        "title": "บทที่ 55 อาณาจักรพันปี"
      },
      {
        "title": "บทที่ 56 การพิพากษาครั้งสุดท้ายและการลงโทษนิรันดร์"
      },
      {
        "title": "บทที่ 57 ฟ้าสวรรค์ใหม่และแผ่นดินโลกใหม่"
      }
    ]
  },
  "en": {
    "gospel-renewed-life": [
      {
        "title": "1. When the Eyes of Our Hearts Are Opened",
        "video": "4K33B_5HMFY",
        "index": 0
      },
      {
        "title": "2. Whose Kingdom Are We Living For?",
        "video": "_UUN79hTXg4",
        "index": 1
      },
      {
        "title": "3. The Flesh, the World, and Satan",
        "video": "VF2V7z5IEJg",
        "index": 2
      },
      {
        "title": "4. Christ’s True Victory",
        "video": "UxPlQrRC89E",
        "index": 3
      },
      {
        "title": "5. A Paradigm Shift: Acceptance and Freedom",
        "video": "PTl677hxc00",
        "index": 4
      },
      {
        "title": "6. You Are Not Alone",
        "video": "3GHHZ_5prvA",
        "index": 5
      },
      {
        "title": "7. The River of Grace",
        "video": "l8nH2njIrro",
        "index": 6
      }
    ],
    "gospel-booklet": [
      {
        "title": "1. What Is the Gospel?",
        "video": "8b1Ban3IS28",
        "index": 0
      },
      {
        "title": "2. Does God Really Exist?",
        "video": "bbbTIz2xfwk",
        "index": 1
      },
      {
        "title": "3. Grace Above Merit-Making",
        "video": "lRnX9-_OuJg",
        "index": 2
      },
      {
        "title": "4. For Those Visiting Church for the First Time",
        "video": "5JE6bTyyAS4",
        "index": 3
      },
      {
        "title": "5. What Is Reformed Faith?",
        "video": "7up7HuBqXL0",
        "index": 4
      },
      {
        "title": "6. Sanctification and the Mortification of Sin",
        "video": "R4uPdkNwCcM",
        "index": 5
      },
      {
        "title": "7. Mission and Missionaries",
        "video": "MAqfHWhesAI",
        "index": 6
      }
    ],
    "faith-basics": [
      {
        "title": "Lesson 1 — Who Is God?",
        "video": "uO59cj91260",
        "index": 31
      },
      {
        "title": "Lesson 2 — What Is the Bible?",
        "video": "QRjnCuPFJig",
        "index": 32
      },
      {
        "title": "Lesson 3 — The Trinity",
        "video": "jGUSTO3Rj3M",
        "index": 33
      },
      {
        "title": "Lesson 4 — God as Creator",
        "video": "xUdmz1ZGhBM",
        "index": 34
      },
      {
        "title": "Lesson 5 — Humanity Created in God's Image",
        "video": "IvtaYfOQPAg",
        "index": 35
      },
      {
        "title": "Lesson 6 — God Cares for and Rules All Things",
        "video": "osjHxQQ3QSo",
        "index": 0
      },
      {
        "title": "Lesson 7 — How Sin Entered the World",
        "video": "BxxhY9IWnfw",
        "index": 1
      },
      {
        "title": "Lesson 8 — What Is Sin?",
        "video": "hEB_THrxFl4",
        "index": 2
      },
      {
        "title": "Lesson 9 — What Sin Does to Humanity",
        "video": "Bm8Te6cBwN8",
        "index": 3
      },
      {
        "title": "Lesson 10 — Can Human Beings Save Themselves?",
        "video": "_BGrFo63fxA",
        "index": 4
      },
      {
        "title": "Lesson 11 — God Promises Salvation to Sinners",
        "video": "NRgTYu8VoB0",
        "index": 5
      },
      {
        "title": "Lesson 12 — God Keeps His People by Covenant",
        "video": "GH3iGwGu1BM",
        "index": 6
      },
      {
        "title": "Lesson 13 — Who Is Jesus Christ?",
        "video": "IjRDD43tGzo",
        "index": 7
      },
      {
        "title": "Lesson 14 — Jesus Is Truly God",
        "video": "-svy_LMhVwk",
        "index": 8
      },
      {
        "title": "Lesson 15 — Jesus Is Truly Man",
        "video": "MP7hyiK11_U",
        "index": 9
      },
      {
        "title": "Lesson 16 — Jesus Died for Sinners",
        "video": "a1khjqN3nds",
        "index": 10
      },
      {
        "title": "Lesson 17 — Jesus Rose from the Dead",
        "video": "HJGkh9Tlll0",
        "index": 11
      },
      {
        "title": "Lesson 18 — Jesus Ascended into Heaven",
        "video": "QbrMOPYSueY",
        "index": 12
      },
      {
        "title": "Lesson 19 — Grace and Salvation",
        "video": "aI9hJY2LtBw",
        "index": 13
      },
      {
        "title": "Lesson 20 — Unconditional Love",
        "video": "nGwPGD929vQ",
        "index": 14
      },
      {
        "title": "Lesson 21 — God Calls Us to New Birth",
        "video": "9yv800dVE00",
        "index": 15
      },
      {
        "title": "Lesson 22 — Repentance and Faith",
        "video": "GcxNldBywbo",
        "index": 16
      },
      {
        "title": "Lesson 23 — Declared Righteous",
        "video": "sEPNhcQ0sRI",
        "index": 17
      },
      {
        "title": "Lesson 24 — Adoption and Holiness",
        "video": "EJjJ7wlg7OA",
        "index": 18
      },
      {
        "title": "Lesson 25 — The Holy Spirit Works in Us",
        "video": "oeL5g7GGIcs",
        "index": 19
      },
      {
        "title": "Lesson 26 — We Pray to God",
        "video": "KBO2UsuJyOo",
        "index": 20
      },
      {
        "title": "Lesson 27 — Reading and Hearing the Word",
        "video": "l98Pq1vz-M8",
        "index": 21
      },
      {
        "title": "Lesson 28 — We Gather as the Church",
        "video": "Sib20r_buQQ",
        "index": 22
      },
      {
        "title": "Lesson 29 — Baptism and the Lord’s Supper",
        "video": "UOEjSHykZyo",
        "index": 23
      },
      {
        "title": "Lesson 30 — Sharing the Gospel and Loving Our Neighbors",
        "video": "hxrF9Qi0NDs",
        "index": 24
      },
      {
        "title": "Lesson 31 — Hope in the Face of Death",
        "video": "7K9T69YAojk",
        "index": 25
      },
      {
        "title": "Lesson 32 — Jesus Christ Will Come Again",
        "video": "yrTDGhMFa6Y",
        "index": 26
      },
      {
        "title": "Lesson 33 — The Dead Will Rise Again",
        "video": "8zb49N41WEM",
        "index": 27
      },
      {
        "title": "Lesson 34 — The Judgment of God",
        "video": "ef6D422Ik70",
        "index": 28
      },
      {
        "title": "Lesson 35 — The New Heavens and the New Earth",
        "video": "huWSr7FWPAE",
        "index": 29
      },
      {
        "title": "Lesson 36 — We Will Live with God Forever",
        "video": "6C8NFyIzmXw",
        "index": 30
      }
    ],
    "grudem-systematic-theology": [
      {
        "title": "1. Introduction to Systematic Theology",
        "video": "8NMmEvWKVUg",
        "index": 0
      },
      {
        "title": "2. The Word of God",
        "video": "DFl-FM9uDXI",
        "index": 1
      },
      {
        "title": "3. The Canon of Scripture",
        "video": "8ks0IfxUYsM",
        "index": 2
      },
      {
        "title": "4. The Authority of Scripture",
        "video": "ueyHFgRSUzs",
        "index": 3
      },
      {
        "title": "5. The Inerrancy of Scripture",
        "video": "7NwVlsokqTw",
        "index": 4
      },
      {
        "title": "6. The Clarity of Scripture",
        "video": "CyU1TM9G5ZI",
        "index": 5
      },
      {
        "title": "7. The Necessity of Scripture",
        "video": "3yKHFKAmCkQ",
        "index": 6
      },
      {
        "title": "8. The Sufficiency of Scripture",
        "video": "taANsgZyKb4",
        "index": 7
      },
      {
        "title": "9. The Existence of God",
        "video": "DnOrFy3fv0o",
        "index": 8
      },
      {
        "title": "10. The Knowability of God",
        "video": "GfWNXYyOOAc",
        "index": 9
      },
      {
        "title": "11. God’s Incommunicable Attributes",
        "video": "2axF9Q__djI",
        "index": 10
      },
      {
        "title": "12. God’s Communicable Attributes (1)",
        "video": "KVvfRzoD4Rw",
        "index": 11
      },
      {
        "title": "13. God’s Communicable Attributes (2)",
        "video": "J3tH86Lmv48",
        "index": 12
      },
      {
        "title": "14. The Trinity",
        "video": "WnQVwohxqq4",
        "index": 13
      },
      {
        "title": "15. Creation",
        "video": "cUPw_PMY6yw",
        "index": 14
      },
      {
        "title": "16. God’s Providence",
        "video": "_IoqMDNA_WA",
        "index": 15
      },
      {
        "title": "17. Miracles",
        "video": "7xS605HSS3Q",
        "index": 16
      },
      {
        "title": "18. Prayer",
        "video": "nqvBYmhDvW4",
        "index": 17
      },
      {
        "title": "19. Angels",
        "video": "p39s8Dtof_U",
        "index": 18
      },
      {
        "title": "20. Satan and Demons",
        "video": "JM1mIACRwtc",
        "index": 19
      },
      {
        "title": "21. The Creation of Man",
        "video": "69Yu0HOyR3I",
        "index": 20
      },
      {
        "title": "22. Man as Male and Female",
        "video": "wu7KIluTNec",
        "index": 21
      },
      {
        "title": "23. The Essential Nature of Man",
        "video": "-8kXO0reHMg",
        "index": 26
      },
      {
        "title": "24. Sin",
        "video": "p6OcgLjtDbU",
        "index": 25
      },
      {
        "title": "25. The Covenants Between God and Man",
        "video": "xxCEMUB7xyE",
        "index": 22
      },
      {
        "title": "26. The Person of Christ",
        "video": "U05glJZBEKw",
        "index": 23
      },
      {
        "title": "26. Supplement: The Two Natures of Jesus (Korean audio)",
        "video": "eSEnlgK5KYQ",
        "index": 24
      },
      {
        "title": "27. The Atonement"
      },
      {
        "title": "28. Resurrection and Ascension"
      },
      {
        "title": "29. The Offices of Christ"
      },
      {
        "title": "30. The Work of the Holy Spirit"
      },
      {
        "title": "31. Common Grace"
      },
      {
        "title": "32. Election and Reprobation"
      },
      {
        "title": "33. The Gospel Call and Effective Calling"
      },
      {
        "title": "34. Regeneration"
      },
      {
        "title": "35. Conversion"
      },
      {
        "title": "36. Justification"
      },
      {
        "title": "37. Adoption"
      },
      {
        "title": "38. Sanctification"
      },
      {
        "title": "39. Baptism in and Filling with the Holy Spirit"
      },
      {
        "title": "40. The Perseverance of the Saints"
      },
      {
        "title": "41. Death and the Intermediate State"
      },
      {
        "title": "42. Glorification"
      },
      {
        "title": "43. Union with Christ"
      },
      {
        "title": "44. The Church: Its Nature, Marks, and Purposes"
      },
      {
        "title": "45. The Purity and Unity of the Church"
      },
      {
        "title": "46. The Power of the Church"
      },
      {
        "title": "47. Church Government"
      },
      {
        "title": "48. The Means of Grace Within the Church"
      },
      {
        "title": "49. Baptism"
      },
      {
        "title": "50. The Lord’s Supper"
      },
      {
        "title": "51. Worship"
      },
      {
        "title": "52. Gifts of the Holy Spirit: General Questions"
      },
      {
        "title": "53. Gifts of the Holy Spirit: Specific Gifts"
      },
      {
        "title": "54. The Return of Christ"
      },
      {
        "title": "55. The Millennium"
      },
      {
        "title": "56. The Final Judgment and Eternal Punishment"
      },
      {
        "title": "57. The New Heavens and New Earth"
      }
    ]
  }
};
