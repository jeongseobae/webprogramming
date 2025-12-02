// ==========================
// 1. 명소 데이터 (관광지)
// ==========================
const jeonbukPlaces = [
    { id: 1, city: '전주', name: '전주 한옥마을', desc: '도심 속에 700여 채의 한옥이 군락을 이루고 있는 국내 최대 규모의 한옥마을입니다. 전통과 현대가 어우러진 거리에서 한복을 입고 거닐며 경기전, 전동성당 등 역사적인 명소를 탐방할 수 있습니다.', img: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/전주한옥마을_전경.JPG', addr: '전북 전주시 완산구 기린대로 99', time: '24시간 개방', phone: '063-282-1330' },
    { id: 2, city: '전주', name: '경기전', desc: '조선을 건국한 태조 이성계의 어진(왕의 초상화)을 봉안하기 위해 1410년에 지어진 역사적인 장소입니다. 울창한 대나무 숲과 고즈넉한 건축물이 어우러져 있어 산책하기 좋으며 포토존으로 유명합니다.', img: 'https://naverbooking-phinf.pstatic.net/20230327_115/1679893386378kAPva_JPEG/banner_x.jpg', addr: '전북 전주시 완산구 태조로 44', time: '09:00 - 18:00', phone: '063-281-2788' },
    { id: 3, city: '군산', name: '초원사진관', desc: '영화 <8월의 크리스마스> 촬영지로 유명한 명소입니다. 영화 속 모습이 그대로 보존되어 있어 마치 영화의 주인공이 된 듯한 기분을 느낄 수 있습니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTEwMDJfOTcg/MDAxNzU5MzcxMzM4OTI2.TLi8tN6LSIRDKepHzcEuEnzQ09zhMYmQIPihAnOj29sg.gcA4RLlM-AxfiY27T4UxjywC1-JhQo534y0fyMQaAmEg.JPEG/DAEC9FB5-E521-471D-966C-CB9AF5D40A9F.jpeg?type=w1500_60_sharpen', addr: '전북 군산시 구영2길 12-1', time: '09:00 - 21:30', phone: '063-445-6879' },
    { id: 4, city: '군산', name: '경암동 철길마을', desc: '판자촌 사이를 지나던 철길의 흔적이 고스란히 남아있는 추억의 거리입니다. 쫀드기, 달고나 등 추억의 간식과 옛 교복 체험을 할 수 있는 상점들이 즐비합니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTA2MjFfMTYw/MDAxNzUwNDk5MzY1Nzk0.czh8ePxx7E2Cfj6J5LWtIBekA90H5CHM5GfNOpt5a-Mg.vmOvr7m9EU3negFbYXHS62GsWFfe76CaiXhmfSe5rEYg.JPEG/6E165387-F936-4BF1-9CD0-AE028F2E41C0.jpeg?type=w1500_60_sharpen', addr: '전북 군산시 경촌4길 14', time: '24시간 개방', phone: '063-453-4986' },
    { id: 5, city: '익산', name: '미륵사지', desc: '백제 무왕 때 창건된 동양 최대의 사찰 터로, 유네스코 세계유산에 등재되어 있습니다. 국보 제11호인 미륵사지 석탑의 웅장한 모습을 볼 수 있습니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTEwMDdfMTA2/MDAxNzU5NzcwMTY3MjAw.jBfqzffOA7jDAt5rqPbvxjFMaP2Oz7rgs7XhhtGHI8cg.RhEuk6Xyh-TiEj_y7bVtUfXBXfZH2fB7JZPnb1ubiQ8g.JPEG/1000068024.jpg.jpg?type=w1500_60_sharpen', addr: '전북 익산시 금마면 기양리 32-2', time: '09:00 - 18:00', phone: '063-830-0900' },
    { id: 6, city: '정읍', name: '내장산 국립공원', desc: '산 안에 숨겨진 것이 무궁무진하다 하여 이름 붙여진 내장산은 한국 최고의 단풍 명소로 손꼽힙니다. 가을이면 온 산이 붉게 물들어 터널을 이루는 단풍 터널이 장관입니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTExMTlfOTUg/MDAxNzYzNTYwNDI3NDM4.W9uwU2uShEnmdSRfAkCRhz_AkwM3yUQNQrvFvgaDQmcg.Ya2s0G758uFaV8B9KVMNN-2DjPbgtmSLUMMydojRTwkg.JPEG/1000692699.jpg.jpg?type=w1500_60_sharpen', addr: '전북 정읍시 내장산로 1207', time: '일출 ~ 일몰', phone: '063-538-7875' },
    { id: 7, city: '남원', name: '광한루원', desc: '고전 소설 <춘향전>의 배경이자 이몽룡과 성춘향이 인연을 맺은 아름다운 정원입니다. 밤이 되면 은은한 조명과 함께 몽환적인 야경이 펼쳐집니다.', img: 'https://naverbooking-phinf.pstatic.net/20250703_135/1751502636159ubbUw_JPEG/banner3.jpg', addr: '전북 남원시 요천로 1447', time: '08:00 - 20:00', phone: '063-625-4861' },
    { id: 8, city: '김제', name: '벽골제', desc: '우리나라에서 가장 오래된 고대 저수지로, 농경 문화의 중심지였던 김제의 역사를 보여줍니다. 매년 가을 지평선 축제가 열리는 장소이기도 합니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTEwMjdfMjcz/MDAxNzYxNDkxNzI1NDY0.AV5OtqemXNGu0C9KNk95oDdgBj4nP_WJof_3-zbd2Vsg.ceqAI3ZajZgCDXsmoCl0mAy7jx4JwWXczDzW9Xe5uHAg.JPEG/1000068846.jpg.jpg?type=w1500_60_sharpen', addr: '전북 김제시 부량면 벽골제로 442', time: '24시간 개방', phone: '063-540-4094' },
    { id: 9, city: '완주', name: '대둔산 도립공원', desc: '호남의 금강산이라 불릴 만큼 기암괴석이 아름다운 명산입니다. 깎아지른 절벽을 연결하는 금강구름다리와 아찔한 경사의 삼선계단은 스릴 만점의 경험을 선사합니다.', img: 'https://www.kctg.or.kr/common/attachFile/getAttachFileDownLoad.do?file_id=FILE_ID00020248&width=806', addr: '전라북도 완주군 운주면 대둔산공원길 23', time: '24시간 개방', phone: '063-263-9521' },
    { id: 10, city: '진안', name: '마이산', desc: '멀리서 보면 마치 말의 귀처럼 보인다고 하여 마이산이라 불립니다. 암마이봉과 숫마이봉 두 봉우리 사이에는 신비한 돌탑들이 쌓여 있는 탑사가 자리 잡고 있습니다.', img: 'https://ldb-phinf.pstatic.net/20150831_81/1440992256801Q9C9p_JPEG/11491367_0.jpg', addr: '전북 진안군 진안읍 마이산로 130', time: '24시간 개방', phone: '063-430-8751' },
    { id: 11, city: '무주', name: '덕유산 향적봉', desc: '겨울이면 눈꽃과 상고대가 피어나는 설경의 성지입니다. 무주리조트에서 곤도라를 이용하면 20분 만에 해발 1,500m 설천봉까지 오를 수 있습니다.', img: 'https://cdn.imweb.me/upload/S201802145a83a6028d5cf/3d1cf045de804.jpg', addr: '전북 무주군 설천면 구천동1로 159', time: '일출 ~ 일몰', phone: '063-322-3174' },
    { id: 12, city: '장수', name: '논개 생가', desc: '임진왜란 당시 왜장을 끌어안고 투신하여 절개를 지킨 의암 주논개 님이 태어난 곳입니다. 생가와 기념관, 동상 등이 잘 조성되어 있어 아이들의 역사 교육 장소로 훌륭합니다.', img: 'https://cdn.visitkorea.or.kr/img/call?cmd=VIEW&id=48b8720a-eaa3-4b18-a0ee-b09d81483e82', addr: '전북 장수군 장계면 논개생가길 31-13', time: '09:00 - 18:00', phone: '063-352-2550' },
    { id: 13, city: '임실', name: '임실 치즈테마파크', desc: '대한민국 치즈의 발상지 임실에서 만나는 유럽풍 테마파크입니다. 드넓은 초지와 동화 속 성 같은 건물들이 이국적인 풍경을 자아냅니다. 치즈 만들기 등 체험 프로그램이 다양합니다.', img: 'https://ldb-phinf.pstatic.net/20201204_186/1607043430113UM3Ob_PNG/QmvNoEgo-tDC8yInBCDc9rRC.png', addr: '전북 임실군 성수면 도인2길 50', time: '09:00 - 18:00', phone: '063-643-2300' },
    { id: 14, city: '순창', name: '강천산 군립공원', desc: '우리나라 최초의 군립공원으로, 산세가 험하지 않고 산책로가 잘 정비되어 있어 맨발 트레킹의 명소로 불립니다. 병풍폭포와 현수교(구름다리)는 강천산의 하이라이트입니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTExMjNfMjkw/MDAxNzYzODk1NTY5Njcz.I_tl1PcEhuLxVxzD0eBesEwvZLW9FNl01SiD55-9SgEg.GYTmTrQ9LMHw4E5Mku_CJMD6XdfSfIhJjfMsRqP_0Tcg.JPEG/20251123_110019.jpg.jpg?type=w1500_60_sharpen', addr: '전북 순창군 팔덕면 강천산길 97', time: '07:00 - 18:00', phone: '063-650-1672' },
    { id: 15, city: '고창', name: '고창읍성', desc: '조선 단종 때 왜적의 침입을 막기 위해 쌓은 석성으로, 원형이 가장 잘 보존된 읍성 중 하나입니다. 성곽을 따라 걷는 답성 놀이가 유명하며, 맹종죽 숲의 신비로운 분위기가 일품입니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTExMjRfMTQz/MDAxNzYzOTYyMTM0NDI4.ejI5seyBQ52sb0h5x-QRv6aMHz9w3xlkZ9Lz4xkxBzEg.Owe2mYZJj-Y1U4ineSIpPhjyJeZTL-S18za7inJ3qDAg.JPEG/20251112_142038.jpg.jpg?type=w1500_60_sharpen', addr: '전북 고창군 고창읍 읍내리 126', time: '05:00 - 22:00', phone: '063-560-2710' },
    { id: 16, city: '부안', name: '채석강', desc: '수만 권의 책을 쌓아 놓은 듯한 층리 구조가 신비로움을 자아내는 해안 절벽입니다. 썰물 때 드러나는 해식동굴은 최고의 인생샷 명소로 꼽히며, 격포해수욕장과 이어져 있습니다.', img: 'https://pup-review-phinf.pstatic.net/MjAyNTEwMDZfMTEy/MDAxNzU5NzI5OTQ4MDk1.vmnsPmWBC07_k_2WU6TKPcDKmSzB-Q1nYNa-xAM25OAg.pcpgaS5qukrhUGSnBjAMrNNgpvcQ4lcX6PoTjOPJncAg.JPEG/20251006_135306.jpg.jpg?type=w1500_60_sharpen', addr: '전북 부안군 변산면 격포리 301-1', time: '24시간 개방', phone: '063-582-7808' }
];

// ==========================
// 2. 축제 데이터
// ==========================
const festivals = [
    { id: 101, season: 'spring', city: '남원', name: '남원 춘향제', desc: '우리나라에서 가장 오래된 전통 축제 중 하나로, 춘향과 몽룡의 사랑 이야기를 주제로 합니다. 춘향 선발대회, 전통 혼례 체험 등 다채로운 행사가 광한루원에서 펼쳐집니다.', img: 'https://img.youtube.com/vi/XhLzvoeMs9g/maxresdefault.jpg', addr: '남원시 광한루원 일원', time: '매년 5월', phone: '063-620-5771' },
    { id: 102, season: 'spring', city: '전주', name: '전주 국제영화제', desc: '전 세계의 실험적이고 독창적인 독립영화를 만날 수 있는 아시아 대표 영화 축제입니다. 영화의 거리 곳곳에서 다채로운 상영작과 감독과의 대화(GV) 등이 진행됩니다.', img: 'https://upload.wikimedia.org/wikipedia/commons/2/23/JeonjuIFF.jpg', addr: '전주시 영화의거리 일대', time: '매년 4월 말 ~ 5월', phone: '063-288-5433' },
    { id: 201, season: 'summer', city: '무주', name: '무주 반딧불축제', desc: '청정 자연 무주에서만 경험할 수 있는 생태 환경 축제입니다. 캄캄한 밤 숲속을 영롱하게 비추는 반딧불이 신비 탐사를 비롯해 낙화놀이 등이 펼쳐집니다.', img: 'https://cdn.100ssd.co.kr/news/photo/201908/63372_43355_529.jpg', addr: '무주군 등나무운동장 일원', time: '매년 8월 말 ~ 9월', phone: '063-324-2440' },
    { id: 202, season: 'summer', city: '군산', name: '군산 문화유산 야행', desc: '근대 역사의 숨결이 살아있는 군산의 밤거리를 거니는 특별한 야간 축제입니다. 문화유산이 밤늦게까지 개방되며, 거리 공연과 플리마켓이 어우러집니다.', img: 'https://959485f3e1dee91b12961488972f324a.cdn.bubble.io/cdn-cgi/image/w=,h=,f=auto,dpr=1,fit=contain/f1751436895810x920693788672111900/%E1%84%80%E1%85%A1%E1%84%85%E1%85%A9%E1%84%91%E1%85%A9%E1%84%89%E1%85%B3%E1%84%90%E1%85%A53.jpg', addr: '군산시 내항 역사문화공간', time: '매년 8월', phone: '063-454-3300' },
    { id: 301, season: 'autumn', city: '김제', name: '김제 지평선축제', desc: '하늘과 땅이 맞닿은 황금 들녘을 배경으로 펼쳐지는 대한민국 대표 농경 문화 축제입니다. 메뚜기 잡기, 연 날리기 등 시골의 정취를 느낄 수 있는 체험이 가득합니다.', img: 'https://www.news1.kr/_next/image?url=https%3A%2F%2Fi3n.news1.kr%2Fsystem%2Fphotos%2F2017%2F9%2F20%2F2740051%2Fno_water.jpg&w=1920&q=75', addr: '김제시 벽골제 일원', time: '매년 9월 말 ~ 10월', phone: '063-540-3031' },
    { id: 302, season: 'autumn', city: '임실', name: '임실 N치즈축제', desc: '고소한 치즈 향기와 천만 송이 국화꽃이 어우러지는 가을 축제입니다. 유럽풍의 치즈 테마파크에서 펼쳐지는 대형 피자 만들기 퍼포먼스가 유명합니다.', img: 'https://i.ytimg.com/vi/hOqStvxDIB8/maxresdefault.jpg', addr: '임실치즈테마파크', time: '매년 10월', phone: '063-643-9500' },
    { id: 401, season: 'winter', city: '남원', name: '바래봉 눈꽃축제', desc: '지리산 허브밸리의 하얀 설원 위에서 펼쳐지는 신나는 겨울 놀이 한마당입니다. 눈썰매, 얼음 썰매 타기는 물론 눈사람 만들기 대회 등 놀거리가 가득합니다.', img: 'https://cdn.jjan.kr/data2/content/image/2022/12/22/.cache/512/20221222580079.jpg', addr: '남원시 운봉읍 허브밸리', time: '매년 1월 ~ 2월', phone: '063-635-0301' },
    { id: 402, season: 'winter', city: '무주', name: '덕유산 눈꽃 여행', desc: '겨울왕국으로 변신한 덕유산의 환상적인 설경을 감상할 수 있는 시기입니다. 곤도라를 타고 향적봉에 오르면 나뭇가지마다 피어난 상고대(눈꽃)가 장관을 이룹니다.', img: 'https://static.hanatour.com/product/2021/11/18/012908no0j/default.jpg', addr: '무주군 덕유산 리조트', time: '매년 12월 ~ 2월', phone: '063-322-9000' }
];

// ==========================
// 3. 맛집 데이터 (전주/군산/남원/익산/완주/기타)
// ==========================
const restaurants = [
    // 전주
    { id: 1001, city: '전주', name: '본가자연순대국', desc: '전주 덕진구 인후동에 위치한 순대국 맛집. 푸짐한 순대와 내장이 들어간 진하고 구수한 국물로 유명합니다.', img: 'https://mblogthumb-phinf.pstatic.net/MjAyNDEyMDlfMTM3/MDAxNzMzNzExMzQ4Mzgw.5li6BQ8WWwCH0ykB1FUUSw9wEXFz0kQKqxsXUdp213Mg.nt3eVszsJFks9Tigt3K9bu6X36ojUH1uSzHeQeuQ-g4g.JPEG/KakaoTalk_20241209_103033021_01.jpg?type=w800', addr: '전주시 덕진구 인후동1가 462-2', time: '11:00 - 21:00', phone: '' },
    { id: 1002, city: '전주', name: '금암면옥', desc: '국수, 만두, 돈까스 등을 판매하는 한식당. 국수 맛집으로 알려져 있으며, 깔끔한 분위기가 특징입니다.', img: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwZOf4_MY5cZ__qjgpUG5D0ptitVfojHeZb6yWvC6CjQieigaJ7v2y9D91RHg0Er1Px6v2dX25OPbPs9F57fOQmpLIILiSKFkhV99S6PetQUZ7418SkhMI0k0dbbaE2Lnfb9cTMjA=s1360-w1360-h1020-rw', addr: '전주시 덕진구 기린대로 400-3', time: '10:30 - 20:30', phone: '063-273-7001' },
    { id: 1003, city: '전주', name: '돈카츠흑심 본점', desc: '프리미엄 돈카츠 전문점. 부드러운 안심과 등심 돈카츠가 인기입니다.', img: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzbON9n8WwWL-gfEXkWDDXfStnKtoF-pmdE_ORJtvMdbc2eqJTuZ0P0hC4ElhJP2jUmirccFCI_yCblFU9wMl77dZd4RMB_QDLG2-X2EVVdpYwNT7jJv9tK4ZmuJcfCsHxm8WVP=s1360-w1360-h1020-rw', addr: '전주시 완산구 전라감영2길 27-1 1층', time: '11:00 - 15:00, 17:00 - 21:00 (월요일 휴무)', phone: '' },
    { id: 1013, city: '전주', name: '해이루', desc: '전주 덕진동에 위치한 인기 한식당. 푸짐하고 정갈한 한정식 메뉴를 선보이며, 단체 식사에 적합합니다.', img: 'https://d12zq4w4guyljn.cloudfront.net/750_750_20250110094738030_menu_068bd32acd8a.webp', addr: '전주시 덕진구 덕진동1가 1276-14', time: '10:00 - 21:30 (월요일 휴무)', phone: '063-272-1829' },
    { id: 1018, city: '전주', name: '호순이감자탕', desc: '진한 국물의 감자탕 전문점. 푸짐한 양으로 해장이나 가족 식사로 좋습니다.', img: 'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAzMTVfMjkw%2FMDAxNzQyMDI2NDgzNDg1.A_ZVA0wxOMcRuy7smD6MXOGlOfMhK-bLjrvn0BFUc4wg.VslUCTgVLb4pSvOZ7ysg0RvdSBLNnFzIYI2uLP0qqwIg.JPEG%2FIMG_4269.jpg&type=sc960_832', addr: '전주시 완산구 강변로 78', time: '10:00 - 15:00, 16:30 - 22:00 (월~금, 브레이크타임)', phone: '063-221-2489' },
    { id: 1020, city: '전주', name: '뽀빠이순대', desc: '순대, 순댓국은 물론 제육볶음과 돼지불고기까지 판매하는 전주 맛집.', img: 'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA0MTBfMjQ4%2FMDAxNzQ0MjQ5NjAzOTU5.D5iaZkByDM7hOYhtq1HdpwpXG8ssjkMDQr2qpiwpzAYg.le5GY0IIqLIuxVEeWVhBJo-AohDvRtBCVeejrD6VP-Ug.JPEG%2F1744010595095-20.jpg&type=sc960_832', addr: '전주시 덕진구 덕용3길 5', time: '11:00 - 21:30 (브레이크타임 15:00~17:00)', phone: '063-212-9045' },
    { id: 1021, city: '전주', name: '카츠모리조', desc: '일본식 프리미엄 돈가스 전문점. 평일 브레이크타임이 있습니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fblogfiles.pstatic.net%2FMjAyNTA2MDhfNzQg%2FMDAxNzQ5MzE1MTg4ODMx.B2R5fgfQeRCPGj-2TlFodZn134eoty9zzGOICqp1yq8g.bQuRkBOuceqoDdx1JtOdjyGliGZ1_2u6JKMn7W3Yj1Yg.JPEG%2FIMG%EF%BC%BF6674.JPG%2F900x1200', addr: '전주시 완산구 선너머2길 26 2층', time: '11:30 - 15:00, 17:00 - 21:00 (월요일 휴무)', phone: '0507-1333-6735' },
    { id: 1019, city: '전주', name: '땅골백반전문', desc: '엄마의 손맛을 느낄 수 있는 정성 가득한 한정식/백반 전문점.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20190125_233%2F1548395906995v3dWX_JPEG%2FoxrVPWrK_wWSL6GnL7jQ_reE.jpeg.jpg', addr: '전주시 완산구 장승배기로 199', time: '10:30 - 20:00 (라스트오더 19:30, 격주 일요일 정기휴무)', phone: '063-228-2009' },
    { id: 1021, city: '전주', name: '연와미당', desc: '구수함이 살아있는 전통 갈비탕집입니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20211224_293%2F1640345222101icu1y_PNG%2F%25BD%25BA%25C5%25A9%25B8%25B0%25BC%25A6_2021-12-24_%25BF%25C0%25C8%25C4_8.26.32.png', addr: '전주시 완산구 백제대로 128', time: '08:00 - 21:30 (브레이크타임 16:30-17:30)', phone: '063-224-4141' },

    // 군산
    { id: 1004, city: '군산', name: '이성당', desc: '대한민국에서 가장 오래된 빵집. 단팥빵과 야채빵을 사기 위해 늘 긴 줄이 늘어섭니다.', img: 'https://cloudfront-ap-northeast-1.images.arcpublishing.com/chosunbiz/FFTHKA2D7QDQB5EX6IDMGPTRAE.jpg', addr: '군산시 중앙로 177', time: '08:00 - 22:00', phone: '063-445-2772' },
    { id: 1005, city: '군산', name: '복성루', desc: '전국 5대 짬뽕 중 하나. 돼지고기 고명이 듬뿍 올라간 진한 국물의 짬뽕이 유명합니다.', img: 'https://img1.daumcdn.net/thumb/R1280x0.fwebp/?fname=http://t1.daumcdn.net/brunch/service/user/flI9/image/fg4AkKS2vwtftJ3-574LVYvDVko.JPG', addr: '군산시 월명로 382', time: '10:00 - 16:00', phone: '063-445-8412' },
    { id: 1006, city: '군산', name: '한일옥', desc: '소고기 무국 하나로 건물을 올린 맛집. 맑고 깊은 국물 맛이 일품인 초원사진관 앞 식당.', img: 'https://mblogthumb-phinf.pstatic.net/MjAyMTA0MDJfMTQ2/MDAxNjE3MzQyMjEwMTA0.tCm1WNH_BYPwGWo2p5M8MkCsQVzNg8_my0ksKc_uboYg.hBCNSltiB7YsmJ0WvV4SLVueH-lHDhlbgeWAdPP_bx0g.JPEG.ohime728/1617341968782.jpg?type=w800', addr: '군산시 구영3길 63', time: '06:00 - 21:30', phone: '063-446-5491' },

    // 남원
    { id: 1007, city: '남원', name: '새집추어탕', desc: '남원 추어탕의 본가. 미꾸라지를 통째로 갈아 만든 진한 국물과 숙회 정식이 별미입니다.', img: 'https://lh3.googleusercontent.com/proxy/3gPAcmm4MbZ8GnSA_2JX9t-FEjG6KOmXqsGPTrMDvxM9gkCUj7lQxLkNLd2503QOZXPz0vj_InDmHft8fkI5jDPJd1MjTshxgHnNEQWs', addr: '남원시 천거길 9', time: '09:00 - 20:30', phone: '063-625-2443' },
    { id: 1008, city: '남원', name: '명문제과', desc: '백종원의 3대 천왕에 나온 빵집. 생크림 슈보르와 꿀아몬드 빵이 나오는 시간엔 줄을 서야 합니다.', img: 'https://media-cdn.tripadvisor.com/media/photo-s/11/61/75/9c/20171124-132441-largejpg.jpg', addr: '남원시 용성로 56', time: '10:00 - 20:00', phone: '063-632-0933' },
    { id: 1009, city: '남원', name: '집밥담다', desc: '깔끔하고 정갈한 한정식. 제철 식재료로 만든 건강한 밥상을 받을 수 있습니다.', img: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwnxAGaAElBLLL0FJhqPv8O5Ww4JzqsAQJPa1nzKlEoM6rhcLYbd1HRDW_HJFvJaTYKxjC5baYmlPVQ0oJD6iwXk_9kaRVLt5_9OOM4xq5-5HibOeER8iZniYZM2n1FcEPVY_s=s1360-w1360-h1020-rw', addr: '남원시 하정2길 10', time: '11:30 - 21:00', phone: '063-625-1020' },

    // 익산
    { id: 1010, city: '익산', name: '동서네낙지', desc: '익산 현지인이 사랑하는 소곱창 낙지볶음. 매콤한 양념에 볶아먹는 우동사리가 필수입니다.', img: 'https://www.changupdo.com/data/franchise/5376/2948708884_bC36Dd40_EB8F99EC849CEB84A4.jpg', addr: '익산시 영등동 530-1', time: '11:30 - 21:00', phone: '063-854-1430' },
    { id: 1017, city: '익산', name: '고메윤', desc: '부드러운 안심과 특제 소스의 조화가 좋은 돈가스 전문점.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240509_16%2F1715258417973XQJCr_JPEG%2F551F5EAF-7947-49D9-BBD9-2079803DB352.jpeg', addr: '익산시 하나로10길 102 1층', time: '11:30 - 20:30 (브레이크타임: 15:00-17:30)', phone: '0507-1348-7674' },
    { id: 1025, city: '익산', name: '무봉리토종순대국 원광대점', desc: '원광대 근처 순대국 맛집. 푸짐한 토종 순대와 진한 국물이 특징입니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20200126_51%2F1580044269475innzN_JPEG%2Flh-4U8VYC8gtQ5FfCkqXdnPu.jpg', addr: '익산시 무왕로 936', time: '08:00 - 21:00', phone: '063-856-6413' },
    { id: 1027, city: '익산', name: '익산 오수장어', desc: '장어구이 전문점. 몸에 좋은 장어 소금구이, 양념구이를 판매합니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20180904_213%2F1535993595866j0Umy_JPEG%2FJIe7xJVHg1rgiHXd7qP2kMn_.jpeg.jpg', addr: '익산시 하나로 472', time: '11:00 - 22:00 (Break: 14:30 - 17:00, 일요일 17:00부터 영업)', phone: '063-836-5100' },
    { id: 1027, city: '익산', name: '대일분식', desc: '두툼한 오징어가 든 매콤 짬뽕라면', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNTExMzBfMjEy%2FMDAxNzY0NDk5NDE3NDUz.Dy9VDvNgMdX9Y0LkviuuBeW_W_tVODsO8_Io1nQD_9gg.vjzijpq22So5crETkC3-rEhA_GdhRZqqU11Ro6qaP_gg.JPEG%2F20251130_120203.jpg.jpg%3Ftype%3Dw1500_60_sharpen', addr: '익산시 중앙로3길 26-7', time: '08:30 - 18:00 (화요일 휴무)', phone: '063-852-2374' },
    { id: 1010, city: '익산', name: '한일식당', desc: '황등비빔밥, 육회비빔밥이 인기 메뉴인 전통 맛집입니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20250507_255%2F1746608032011FFVYi_JPEG%2F1000251207.jpg', addr: '익산시 황등면 황등로 106', time: '11:00 - 19:00 (브레이크타임: 15:00-17:00)', phone: '063-856-4471' },

    // 완주
    { id: 1014, city: '완주', name: '명가왕짬뽕', desc: '화끈한 국물과 해물이 듬뿍 들어간 짬뽕 전문점. 현지인들이 즐겨 찾는 완주 대표 중식 맛집입니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNDA1MDdfMjcx%2FMDAxNzE1MDc4NDI3Mjgw.PSw9p8E5vKTKGpUWip6btl4RIThcDBn08jn-ynzR7vcg.4HaLgZvgdGPojWJvlCIIYwfH2gfjbjE3-_Y1vXXnFl4g.JPEG%2FB6893E62-E46A-4581-B511-D7CD3FA0D4D7.jpeg%3Ftype%3Dw1500_60_sharpen', addr: '완주군 봉동읍 봉동동서로 134-75 (수요일 휴무)', time: '11:00 - 15:00', phone: '0507-1329-8060' },
    { id: 1015, city: '완주', name: '고산촌', desc: '완주 고산 인근에 위치한 한식당으로, 정갈한 찌개와 구이, 식사류를 즐길 수 있는 로컬 맛집입니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fpup-review-phinf.pstatic.net%2FMjAyNTExMDdfMTE0%2FMDAxNzYyNDkyNjMyNDM3.aFMSZTXyvsDCiNLyFOA03PwQzv116h0uPhGc5SJqjhQg.T5i7RilmeY-E7lfb7CJqfGe5pXxJB7Ps2DnufC2PDa8g.JPEG%2F20251107_114630.heic.jpg%3Ftype%3Dw1500_60_sharpen', addr: '완주군 고산면 남봉로 132-4', time: '10:00 - 21:00', phone: '0507-1364-8899' },
    { id: 1016, city: '완주', name: '향수원', desc: '전통 한옥 분위기에서 한식과 차를 함께 즐길 수 있는 공간으로, 조용히 힐링하기 좋은 완주 힐링 맛집입니다.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20220727_182%2F1658876477535XKQwz_JPEG%2FScreenshot_20220726-230059_Instagram.jpg', addr: '완주군 봉동읍 제상로 31', time: '11:00 - 20:00', phone: '063-261-4229' },
    { id: 1022, city: '완주', name: '우리국수', desc: '완주 봉동의 로컬 국수 맛집. 깔끔하고 정갈한 잔치국수가 대표 메뉴.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20200301_8%2F15830394679420vry2_JPEG%2FE7cikP6cfu9IJSlyN_cWoESx.jpg', addr: '완주군 봉동읍 봉동서로 136-3', time: '변동 가능', phone: '063-261-7281' },
    { id: 1023, city: '완주', name: '진소바 봉동본점', desc: '쫄깃한 소바와 투박한 반찬의 조화가 일품인 일식 소바 전문점.', img: 'https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20230325_110%2F16797204690752bNBB_JPEG%2F1679720459500.jpg', addr: '완주군 봉동읍 봉동로 336', time: '11:00 - 19:00 (라스트오더 18:30)', phone: '0507-1459-2291' },
    { id: 1024, city: '완주', name: '유성식당', desc: '특 순대국밥으로 배불리 먹는 행복을 선사하는 순대, 순댓국 전문점.', img: 'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDA1MDNfOTgg%2FMDAxNTg4NTEwNDk2ODUy.Zxog1Kk4bNFuqXjRHMD6xx5vaCshFLYQ0W9r6beiFEAg.YVf8ywKSOc_4AQWvt2U_uyQslYVrhF4Y8gzliB1pOUwg.JPEG.hopeu_self90%2FKakaoTalk_20200503_215415027.jpg&type=sc960_832', addr: '완주군 삼례읍 동학로 29', time: '07:00 - 21:00 (매주 월요일 정기휴무)', phone: '063-291-8182' },

    // 기타 (부안/임실 등)0
    { id: 1011, city: '부안', name: '변산명인바지락죽', desc: '서해안의 신선한 바지락을 듬뿍 넣은 죽. 인삼이 들어가 보양식으로도 훌륭합니다.', img: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/2a/6e/8a/photo0jpg.jpg?w=1200&h=1200&s=1', addr: '부안군 변산면 변산해변로 794', time: '08:40 - 19:30', phone: '063-584-7171' },
    { id: 1012, city: '임실', name: '치즈하우스', desc: '임실치즈테마파크 내에 위치한 레스토랑. 신선한 임실 치즈로 만든 돈가스와 스파게티가 인기입니다.', img: 'https://mblogthumb-phinf.pstatic.net/MjAyMzA0MTZfMTM4/MDAxNjgxNjQ1NjYyMzAx.JtSoW9KwnxKyVv93pHvdpEJeKGTtG85p-kRUOwoA6gcg.p35qk9op5MtAJuu4o33BguEhmo1ARQ0-zS-aHFkHANog.JPEG.amyangela/KakaoTalk_20230416_202759285.jpg?type=w800', addr: '임실군 성수면 도인2길 50', time: '10:30 - 19:00', phone: '063-643-9500' },
    { id: 1026, city: '김제', name: '아옛날', desc: '따뜻한 국물과 얼큰한 양념이 어우러진 옛날 국수 전문점.', img: 'https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMjBfMTc1%2FMDAxNzM3MzQ5NzE0MzY0.pwB_XKOzztvoFyPIe0sDqhXmk0AAHuxVvLrMAtIjXywg._vJEGqiVtUlf3Cnm-19OJkP-t1hwOsOgqlz0cf8LjX8g.JPEG%2FIMG_9599.jpg', addr: '김제시 금산면 봉황로 87', time: '10:30 - 15:00 (토요일은 20:00까지, 수요일 휴무)', phone: '063-542-0199' },

];

// ==========================
// 4. 상태 변수
// ==========================
let likedPlaceIds = [];

// ==========================
// 5. 초기화
// ==========================
document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    // 찜한 항목 로드
    const savedLikes = localStorage.getItem('likedPlaceIds');
    if (savedLikes) {
        likedPlaceIds = JSON.parse(savedLikes);
    }

    showRecommendedPlaces(); // 초기 화면

    // 검색 이벤트
    const searchBtn = document.getElementById('search-button');
    if (searchBtn) searchBtn.addEventListener('click', handleSearch);

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }

    // 홈 상단 버튼
    const recomBtn = document.getElementById('show-recom-btn');
    const allBtn = document.getElementById('show-all-btn');
    const likedBtn = document.getElementById('show-liked-btn');

    if (recomBtn) recomBtn.addEventListener('click', showRecommendedPlaces);
    if (allBtn) allBtn.addEventListener('click', showAllPlaces);
    if (likedBtn) likedBtn.addEventListener('click', showLikedPlaces);
    
    // 축제 탭 초기화
    const springBtn = document.querySelector('.season-tabs button:first-child');
    if (springBtn) filterFestival('spring', springBtn);

    // 맛집 탭 초기화 (전체 보기)
    const allFoodBtn = document.querySelector('.food-tabs button:first-child');
    if (allFoodBtn) filterFood('all', allFoodBtn);
}

// ==========================
// 6. 화면 전환 함수
// ==========================
function hideAllSections() {
    const home = document.getElementById('home-section');
    const fest = document.getElementById('festival-section');
    const food = document.getElementById('food-section');

    if (home) home.style.display = 'none';
    if (fest) fest.style.display = 'none';
    if (food) food.style.display = 'none';
}

function showHomePage() {
    hideAllSections();
    const home = document.getElementById('home-section');
    if (home) home.style.display = 'block';
    window.scrollTo(0, 0);
    showRecommendedPlaces();
}

function showFestivalPage() {
    hideAllSections();
    const fest = document.getElementById('festival-section');
    if (fest) fest.style.display = 'block';
    window.scrollTo(0, 0);
}

function showFoodPage() {
    hideAllSections();
    const foodSection = document.getElementById('food-section');
    if (foodSection) {
        foodSection.style.display = 'block';
        const allBtn = document.querySelector('.food-tabs button');
        if (allBtn) filterFood('all', allBtn);
    }
    window.scrollTo(0, 0);
}

// ==========================
// 7. 홈(명소) 관련 함수
// ==========================
function showRecommendedPlaces() {
    const titleEl = document.getElementById('section-title');
    if (titleEl) titleEl.innerText = "#전북_베스트_추천명소";

    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';

    updateHomeButtons('show-recom-btn');

    const recomIds = [1, 6, 16];
    const recomList = jeonbukPlaces.filter(p => recomIds.includes(p.id));
    renderCards(recomList, 'card-grid');
}

function showAllPlaces() {
    const titleEl = document.getElementById('section-title');
    if (titleEl) titleEl.innerText = "#전북_여행지_모두보기";

    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';

    updateHomeButtons('show-all-btn');
    renderCards(jeonbukPlaces, 'card-grid');
}

function showLikedPlaces() {
    const titleEl = document.getElementById('section-title');
    if (titleEl) titleEl.innerText = "#내가_찜한_장소";

    updateHomeButtons('show-liked-btn');

    const allItems = [...jeonbukPlaces, ...festivals, ...restaurants];
    const likedItems = allItems.filter(item => likedPlaceIds.includes(item.id));
    renderCards(likedItems, 'card-grid');
}

function updateHomeButtons(activeId) {
    const ids = ['show-recom-btn', 'show-all-btn', 'show-liked-btn'];
    ids.forEach(id => {
        const btn = document.getElementById(id);
        if (!btn) return;
        if (id === activeId) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

// ==========================
// 8. 공통 카드 렌더링
// ==========================
function renderCards(items, targetGridId = 'card-grid') {
    const cardGrid = document.getElementById(targetGridId);
    if (!cardGrid) return;

    if (items.length === 0) {
        cardGrid.innerHTML = '<p class="no-result">내역이 없습니다.</p>';
        return;
    }

    cardGrid.innerHTML = items.map(createCardHTML).join('');
}

function createCardHTML(item) {
    const isLiked = likedPlaceIds.includes(item.id);
    const heartClass = isLiked ? 'fa-solid fa-heart liked' : 'fa-regular fa-heart';

    return `
        <div class="card">
            <img src="${item.img}" alt="${item.name}"
                 onclick="openDetail(${item.id})" style="cursor:pointer;"
                 onerror="this.onerror=null; this.src='https://placehold.co/600x400/e0e0e0/333333?text=No+Image';">

            <button class="like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(${item.id})">
                <i class="${heartClass}"></i>
            </button>

            <div class="card-body">
                <span class="city-tag">${item.city}</span>
                <h4 onclick="openDetail(${item.id})" style="cursor:pointer;">${item.name}</h4>
                <p class="card-desc">${item.desc}</p>
            </div>
        </div>
    `;
}

// ==========================
// 9. 맛집 필터링 (전주/익산/완주/기타)
// ==========================
function filterFood(city, btnElement) {
    const buttons = document.querySelectorAll('.food-tabs .nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    const titleEl = document.getElementById('food-title');
    let filtered = [];

    if (city === 'all') {
        filtered = restaurants;
        if (titleEl) titleEl.innerText = "#전북_미식여행_전체보기";
    } else if (city === '기타') {
        // 그 외 지역: 전주, 익산, 완주 제외
        const baseCities = ['전주', '익산', '완주'];
        filtered = restaurants.filter(r => !baseCities.includes(r.city));
        if (titleEl) titleEl.innerText = "#전북_숨은_맛집_발견";
    } else {
        // 전주 / 익산 / 완주 개별 필터
        filtered = restaurants.filter(r => r.city === city);
        if (titleEl) titleEl.innerText = `#${city}_맛집_탐방`;
    }

    renderCards(filtered, 'food-grid');
}

// ==========================
// 10. 축제 필터링
// ==========================
function filterFestival(season, btnElement) {
    const buttons = document.querySelectorAll('.season-tabs .nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    const titles = {
        spring: '🌸 설레는 봄 축제',
        summer: '🌊 시원한 여름 축제',
        autumn: '🍁 풍요로운 가을 축제',
        winter: '❄️ 낭만적인 겨울 축제'
    };

    const titleEl = document.getElementById('festival-title');
    if (titleEl) titleEl.innerText = titles[season];

    const filtered = festivals.filter(f => f.season === season);
    renderCards(filtered, 'festival-grid');
}

// ==========================
// 11. 찜하기 토글 (LocalStorage 연동)
// ==========================
window.toggleLike = function (id) {
    if (likedPlaceIds.includes(id)) {
        likedPlaceIds = likedPlaceIds.filter(itemId => itemId !== id);
    } else {
        likedPlaceIds.push(id);
    }

    localStorage.setItem('likedPlaceIds', JSON.stringify(likedPlaceIds));

    // 현재 어떤 섹션에 있는지에 따라 다시 렌더링
    const homeSection = document.getElementById('home-section');
    const festivalSection = document.getElementById('festival-section');
    const foodSection = document.getElementById('food-section');

    if (homeSection && homeSection.style.display !== 'none') {
        const activeBtn = document.querySelector('.nav-buttons .nav-btn.active');
        if (activeBtn && activeBtn.id === 'show-liked-btn') showLikedPlaces();
        else if (activeBtn && activeBtn.id === 'show-recom-btn') showRecommendedPlaces();
        else if (activeBtn && activeBtn.id === 'show-all-btn') {
            const searchInput = document.getElementById('search-input');
            if (searchInput && searchInput.value.trim()) handleSearch();
            else showAllPlaces();
        }
    } else if (festivalSection && festivalSection.style.display !== 'none') {
        const activeSeasonBtn = document.querySelector('.season-tabs .nav-btn.active');
        if (activeSeasonBtn) {
            const txt = activeSeasonBtn.innerText;
            const season =
                txt.includes('봄') ? 'spring' :
                txt.includes('여름') ? 'summer' :
                txt.includes('가을') ? 'autumn' : 'winter';
            filterFestival(season, activeSeasonBtn);
        }
    } else if (foodSection && foodSection.style.display !== 'none') {
        const activeFoodBtn = document.querySelector('.food-tabs .nav-btn.active');
        if (activeFoodBtn) {
            const txt = activeFoodBtn.innerText;
            let filterKey = 'all';

            if (txt.includes('전주')) filterKey = '전주';
            else if (txt.includes('익산')) filterKey = '익산';
            else if (txt.includes('완주')) filterKey = '완주';
            else if (txt.includes('그 외')) filterKey = '기타';
            else filterKey = 'all';

            filterFood(filterKey, activeFoodBtn);
        }
    }
};

// ==========================
// 12. 검색 기능 (전체 데이터 검색)
// ==========================
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    const searchTerm = searchInput.value.trim();

    hideAllSections();
    const home = document.getElementById('home-section');
    if (home) home.style.display = 'block';

    updateHomeButtons('');

    const titleEl = document.getElementById('section-title');
    if (titleEl) titleEl.innerText = `#검색결과: ${searchTerm}`;

    if (searchTerm === "") {
        showAllPlaces();
        return;
    }

    const allItems = [...jeonbukPlaces, ...festivals, ...restaurants];
    const filtered = allItems.filter(p =>
        p.name.includes(searchTerm) || p.city.includes(searchTerm)
    );

    renderCards(filtered, 'card-grid');
}

// ==========================
// 13. 상세 모달
// ==========================
window.openDetail = function (id) {
    const allItems = [...jeonbukPlaces, ...festivals, ...restaurants];
    const item = allItems.find(p => p.id === id);
    if (!item) return;

    document.getElementById('detail-img').src = item.img;
    document.getElementById('detail-name').innerText = item.name;
    document.getElementById('detail-addr').innerText = item.addr || '정보 없음';
    document.getElementById('detail-time').innerText = item.time || '정보 없음';
    document.getElementById('detail-phone').innerText = item.phone || '정보 없음';
    document.getElementById('detail-desc').innerText = item.desc;

    document.getElementById('detail-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
};

window.closeDetail = function () {
    document.getElementById('detail-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
};
