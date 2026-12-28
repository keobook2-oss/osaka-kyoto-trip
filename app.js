const TRIP_DAYS = [
  {
    id: "day-1",
    tabLabel: "1월 10일(1일차)",
    shortSub: "오사카 입국·야경",
    dayCode: "DAY 01 · 01.10",
    kanji: "大阪",
    title: "오사카의 첫 밤",
    dateText: "2027년 1월 10일 일요일",
    route: ["간사이공항", "난바", "덴노지", "신세카이", "나카노시마"],
    sourceNote: "출처: 공유해 주신 구글시트 '1월 10일' 탭. 시간은 일정표 기준이며, 교통편·발권 방식·운영시간은 출발 전 확인.",
    sections: [
      {
        kanjiNum: "一",
        heading: "공항에서 덴노지까지",
        items: [
          {
            num: "01",
            time: "15:20-17:00",
            title: "비행기 탑승",
            desc: "출발 전 Visit Japan Web 등록을 완료하고 QR코드를 캡처해 두기."
          },
          {
            num: "02",
            time: "17:00-18:20",
            title: "입국심사 및 수하물 수령",
            desc: "간사이공항 제1터미널에서 입국 수속. 시트에는 도착 직후 Visit Japan Web 키오스크에서 지문·얼굴을 먼저 등록하는 것으로 계획함. 교통카드는 미리 충전 권장."
          },
          {
            num: "03",
            time: "18:35-19:15",
            title: "난카이 라피트 탑승",
            desc: "간사이공항역 → 난카이 난바역 직통(약 38분). 공식 웹 디지털 티켓과 클룩 등 바우처의 사용 방식이 다르므로, 좌석권 교환이 필요한 경우 창구·발권기에서 교환."
          },
          {
            num: "04",
            time: "19:15-19:35",
            title: "미도스지선 환승 → 덴노지역",
            desc: "오사카 메트로 난바역에서 나카모즈 방면 탑승. 덴노지역 하차(3정거장, 열차 약 6분)."
          },
          {
            num: "05",
            time: "19:35-19:50",
            title: "코인락커에 짐 보관",
            desc: "미도스지선 덴노지역 서쪽 개찰구(하루카스 방면) 밖 락커 이용. 대형 칸이 만석이면 JR 덴노지역 중앙 개찰구·아베노바시역 방면 락커 확인. 역 마감 전 짐을 찾고, 짐을 맡긴 뒤 아베노 하루카스 16층 매표소로 이동."
          }
        ]
      },
      {
        kanjiNum: "二",
        heading: "오사카 야경에서 호텔까지",
        items: [
          {
            num: "06",
            time: "19:50-21:00",
            title: "하루카스 300 야경 감상",
            desc: "16층 매표소에서 티켓 교환·전용 엘리베이터 탑승 → 60층 야경·사진 → 58층 야외 정원·음료 → 59층 기념품 숍·하행 엘리베이터. 시트 기준 마지막 입장 21:30, 폐관 22:00."
          },
          {
            num: "07",
            time: "21:00-22:10",
            title: "쓰텐카쿠·신세카이 야식",
            desc: "덴노지공원을 가로질러 도보 이동(약 12분). 쓰텐카쿠 네온 야경 촬영 후 신세카이에서 쿠시카쓰. 22:10 전 식사 마무리."
          },
          {
            num: "08",
            time: "22:10-22:40",
            title: "덴노지에서 짐 수령 → 요도야바시",
            desc: "도부쓰엔마에역 → 덴노지역(미도스지선 1정거장, 약 1분). 캐리어를 찾고 반대 방향인 신오사카 방면 열차를 타고 요도야바시역 하차(약 13분)."
          },
          {
            num: "09",
            time: "22:40-23:10",
            title: "요도야바시·나카노시마 강변 산책",
            desc: "요도야바시 다리에서 오사카 시청·중앙공회당·강변 라이트업을 감상하고 호텔 방향으로 이동. 시트에는 23시 전후 소등 전 관람으로 계획함."
          },
          {
            num: "10",
            time: "23:10-23:30",
            title: "칸데오 호텔 오사카 더 타워",
            desc: "요도야바시역 기준 도보 약 6분. 23시경 늦은 체크인 예정이라고 호텔에 미리 알리기."
          },
          {
            num: "11",
            time: "23:30~",
            title: "호텔 스파·휴식",
            desc: "최상층 노천 스파에서 여행 첫날을 마무리."
          }
        ]
      }
    ]
  },
  {
    id: "day-2",
    tabLabel: "1월 11일(2일차)",
    shortSub: "아라시야마·교토",
    dayCode: "DAY 02 · 01.11",
    kanji: "嵐山",
    title: "아라시야마에서 교토의 밤까지",
    dateText: "2027년 1월 11일 월요일 · 성인의 날",
    route: ["오사카", "아라시야마", "교토역", "우메코지"],
    sourceNote: "출처: 공유 구글시트 '1월 11일' 일정표 · 시간, 요금 및 운영 안내는 시트 기준.",
    sections: [
      {
        kanjiNum: "一",
        heading: "오사카에서 아라시야마까지",
        items: [
          {
            num: "01",
            time: "9:00-9:30",
            title: "칸데오 호텔 체크아웃 → JR 오사카역 이동",
            desc: "요도야바시역(미도스지선) 1정거장 탑승 → 우메다역 하차 후 JR 오사카역 도보 환승. 당일 오전에 구글 지도나 재패니즈 트랜짓(Japan Transit) 앱으로 실시간 열차 시각만 한 번 확인하고 이동."
          },
          {
            num: "02",
            time: "9:30-10:30",
            title: "JR 신쾌속 + 사가노선으로 숙소 앞 직행",
            desc: "JR 오사카역 → 교토역(29분) → 교토역 31~33번 승강장(JR 사가노선) 환승 → 우메코지교토니시역 하차(3분). 교토역 환승 시 보라색 표지판(Sagano Line) 확인."
          },
          {
            num: "03",
            time: "10:30-10:50",
            title: "교토 우메코지 카덴쇼 짐 보관",
            desc: "체크인 전 캐리어 무료 보관 후 보관 번호표 수령."
          },
          {
            num: "04",
            time: "10:50-11:30",
            title: "JR 사가노선 아라시야마 직통 이동",
            desc: "우메코지교토니시역 → 사가아라시야마역 직통 탑승(12~14분) → 하차 후 남쪽 출구(도게츠교·치쿠린 방면) 이동."
          },
          {
            num: "05",
            time: "11:30-12:20",
            title: "치쿠린(대나무숲) & 노노미야 신사",
            desc: "대나무숲길 산책, 인연·학업의 신사 노노미야 신사 참배 후 대나무숲 북쪽 출구 방면으로 이동. 입구가 붐비면 안쪽까지 걸으며 비교적 여유 있는 곳에서 사진 촬영 / 북쪽 출구로 나가면 텐류지 정원 북문과 바로 연결됨. 점심 식당(요시무라·이츠키차야 등) 현장 웨이팅 시 텐류지 관광 전 미리 번호표 수령 권장."
          },
          {
            num: "06",
            time: "12:30-13:00",
            title: "텐류지(천룡사) 소겐치 정원 관람",
            desc: "텐류지 소겐치 연못 정원 산책(정원 관람료 500엔, 본당 내부 추가 시 +300엔) 후 정문으로 퇴장. 치쿠린 북쪽 출구와 바로 이어져 동선 추가 거리 없음 / 현장 매표소 입장(예약 불필요) / 본당 내부 관람 시 마룻바닥이 차가우므로 두꺼운 양말 착용 권장."
          }
        ]
      },
      {
        kanjiNum: "二",
        heading: "아라시야마에서 교토의 밤까지",
        items: [
          {
            num: "07",
            time: "13:00-14:10",
            title: "아라시야마 점심 식사",
            desc: "아라시야마 요시무라(소바) / 이츠키차야(덮밥 정식, 사전 온라인 예약 추천) / 유도후(두부요리). ※ 현금만 받는 노포 식당이 많으므로 1,000엔권 지폐·동전 지참 필수."
          },
          {
            num: "08",
            time: "14:10-16:40",
            title: "도게츠교 & 상점가 산책 + 녹차(말차) 카페",
            desc: "도게츠교 강변 산책 및 메인 상점가 구경 후 말차·커피 카페 휴식 (아라비카 % 응커피, 빵과 에스프레소와 정원 등). ※ 1월 강바람이 차가우므로 핫팩·장갑 지참 / 해 질 녘(16:30 전후) 란덴 아라시야마역 구내 기모노 포레스트 점등 관람 후 역으로 이동."
          },
          {
            num: "09",
            time: "16:40-17:25",
            title: "아라시야마 → 교토역",
            desc: "기모노 포레스트에서 사가아라시야마역까지 도보 이동(약 10분) → JR 사가노선 탑승 후 교토역 이동(약 16분)."
          },
          {
            num: "10",
            time: "17:25-19:30",
            title: "교토역 스카이웨이 야경 & 저녁 식사",
            desc: "10층 공중경로(스카이웨이)에서 교토 타워 야경·대계단 일루미네이션 감상 + 같은 층 교토 라멘 코지 또는 교토역 식당가 저녁 식사. ※ 스카이웨이는 무료 입장 및 실내 유리 통로 / 저녁 식사 후 교토역 1층·지하에서 간식·음료 구매 추천."
          },
          {
            num: "11",
            time: "19:30-20:20",
            title: "교토 우메코지 카덴쇼 복귀 & 체크인",
            desc: "교토역에서 JR 사가노선 1정거장(3분) 탑승 후 숙소 복귀 → 프론트 보관 번호표 제시 후 짐 수령·체크인. [주의·꿀팁] 체크인 직후 1층 유카타 코너에서 마음에 드는 디자인·사이즈의 유카타를 먼저 선점할 것."
          },
          {
            num: "12",
            time: "20:30-23:30",
            title: "유카타·야식 라멘·심야 전세탕",
            desc: "21:30 무료 야식 라멘('요나키 소바') 시식 → 22시 이후 5개 테마 무료 전세탕 및 대욕장 온천욕 + 무료 아이스크림/야쿠르트 시식. ※ 라멘은 21:20쯤 미리 내려가야 대기 적음 / 전세탕은 객실 TV 또는 입구 전광판에서 빈방(空) 표시 확인 후 선착순 이용."
          }
        ]
      }
    ]
  },
  {
    id: "day-3",
    tabLabel: "1월 12일(3일차)",
    shortSub: "청수사·기온·다도",
    dayCode: "DAY 03 · 01.12",
    kanji: "京都",
    title: "청수사에서 기온의 밤까지",
    dateText: "2027년 1월 12일 화요일",
    route: ["우메코지", "청수사", "니넨자카", "기온", "폰토초"],
    sourceNote: "출처: 공유 구글시트 '1월 12일' 일정표 · 추천 동선 반영 / 다도 예약 시각과 버스 정류장·방향은 당일 확인.",
    sections: [
      {
        kanjiNum: "一",
        heading: "청수사에서 말차 다도까지",
        items: [
          {
            num: "01",
            time: "08:00-08:50",
            title: "우메코지 카덴쇼 → 청수사",
            desc: "버스 하차 후 오르막 도보까지 포함해 08:50 도착 목표. 아침 체력을 아끼려면 이 구간만 택시 이용."
          },
          {
            num: "02",
            time: "08:50-09:40",
            title: "청수사 관람",
            desc: "한적한 시간에 본당 무대 전망과 오토와 폭포 관람. 겨울 아침 산자락이니 방한 복장 챙기기."
          },
          {
            num: "03",
            time: "09:40-11:30",
            title: "산넨자카·니넨자카 산책",
            desc: "옛 골목을 따라 내려오며 사진 촬영과 기념품 구경. 다다미 스타벅스는 대기가 짧으면 들르기."
          },
          {
            num: "04",
            time: "11:30-13:00",
            title: "니넨자카 인근 점심",
            desc: "다도 장소에서 멀어지지 않는 곳으로 선택. 줄이 길면 다른 후보로 이동해 13:00쯤 식사 마무리."
          },
          {
            num: "05",
            time: "13:00-13:45",
            title: "니넨자카 골목 → 다도 장소",
            desc: "근처를 둘러보고 예약 안내에서 Flower Teahouse 지점을 확인해 13:45까지 도착."
          },
          {
            num: "06",
            time: "14:00-15:00",
            title: "교토 말차 다도 체험",
            desc: "Flower Teahouse에서 말차를 직접 저어 보고 화과자 맛보기. 실제 체험 시각은 예약 확인서 기준.",
            highlight: true,
            tag: "예약 체험"
          }
        ]
      },
      {
        kanjiNum: "二",
        heading: "기온 골목에서 가모강의 밤까지",
        items: [
          {
            num: "07",
            time: "15:00-16:30",
            title: "기온 하나미코지 산책",
            desc: "니넨자카에서 기온까지 걸어가 밝을 때 목조 거리를 둘러보기. 여유가 있으면 카페에서 쉬기."
          },
          {
            num: "08",
            time: "16:30-17:20",
            title: "야사카 신사 제등 야경",
            desc: "해 질 무렵 신사에 도착해 경내를 둘러보고 불이 켜진 제등 감상."
          },
          {
            num: "09",
            time: "17:20-18:00",
            title: "기온 시라카와 → 시조대교",
            desc: "시라카와 물길과 목조 거리 야경을 보고 시조대교를 건너 가모강 감상."
          },
          {
            num: "10",
            time: "18:00-20:00",
            title: "폰토초 골목 저녁 식사",
            desc: "등불이 켜진 골목에서 야키토리·스키야키·오반자이 등 선택. 대기가 길면 강변 산책은 식사 뒤로."
          },
          {
            num: "11",
            time: "20:00-20:40",
            title: "교토 우메코지 카덴쇼 복귀",
            desc: "시조 가와라마치 쪽에서 버스 또는 택시 이용. 버스는 정류장과 탑승 방향 확인."
          },
          {
            num: "12",
            time: "20:40 이후",
            title: "유카타·온천·휴식",
            desc: "전세탕과 야식 라멘은 컨디션에 따라 선택. 다음 날 체크아웃을 위해 캐리어 미리 정리."
          }
        ]
      }
    ]
  },
  {
    id: "day-4",
    tabLabel: "1월 13일(4일차)",
    shortSub: "나라·도톤보리",
    dayCode: "DAY 04 · 01.13",
    kanji: "奈良",
    title: "나라의 사슴에서 오사카의 밤까지",
    dateText: "2027년 1월 13일 수요일",
    route: ["교토", "나라공원", "신사이바시", "도톤보리"],
    sourceNote: "출처: 공유 구글시트 '1월 13일' 일정표 기준.",
    sections: [
      {
        kanjiNum: "一",
        heading: "교토에서 나라를 지나 오사카로",
        items: [
          {
            num: "01",
            time: "08:00-10:30",
            title: "카덴쇼 아침 온천",
            desc: "아침 온천 후 짐 정리."
          },
          {
            num: "02",
            time: "10:30-10:45",
            title: "체크아웃",
            desc: "프런트에서 체크아웃."
          },
          {
            num: "03",
            time: "10:45-11:45",
            title: "교토 → 긴테쓰 나라역",
            desc: "우메코지교토니시역 → 교토역(1정거장) → 긴테쓰 특급·급행 → 긴테쓰 나라역(약 45~50분)."
          },
          {
            num: "04",
            time: "11:45-12:00",
            title: "나라역 코인로커",
            desc: "개찰구 안팎 대형 로커에 캐리어 보관. 만석이면 역 내 관광안내소 유인 보관소 이용."
          },
          {
            num: "05",
            time: "12:00-13:00",
            title: "나라공원 사슴 산책",
            desc: "나라공원 입구부터 도다이지 남대문 일대까지 산책하며 사슴 센베 체험."
          },
          {
            num: "06",
            time: "13:00-14:00",
            title: "나라공원·나라역 점심",
            desc: "시즈카 공원점, 돈카츠 간코 나라점, 가마메시차즈케 GRANCHA, 에도가와 나라점 중 선택. 식후 나카타니도 쑥 모찌."
          },
          {
            num: "07",
            time: "14:00-14:15",
            title: "캐리어 수령",
            desc: "긴테쓰 나라역으로 돌아와 코인로커에서 캐리어 수령."
          },
          {
            num: "08",
            time: "14:15-15:10",
            title: "나라 → 신사이바시 숙소",
            desc: "긴테쓰 나라선 쾌속급행·급행 → 오사카난바역 또는 니혼바시역 → 숙소 도보 이동."
          }
        ]
      },
      {
        kanjiNum: "二",
        heading: "신사이바시에서 도톤보리의 밤까지",
        items: [
          {
            num: "09",
            time: "15:10-15:40",
            title: "DEL style 오사카 신사이바시 체크인",
            desc: "캐리어를 풀고 가볍게 정비. 시트상 15:00 전후 체크인 가능."
          },
          {
            num: "10",
            time: "15:40-17:55",
            title: "신사이바시 쇼핑",
            desc: "파르코 6층·다이마루 9층 애니 구경 → 아메리카무라 간식·편집숍 → 신사이바시스지 로드숍·드럭스토어."
          },
          {
            num: "11",
            time: "17:55-18:15",
            title: "숙소 복귀·쇼핑 짐 보관",
            desc: "신사이바시에서 도보 약 3~5분. 쇼핑한 물건을 숙소에 두고 가볍게 정비."
          },
          {
            num: "12",
            time: "18:15-18:45",
            title: "도톤보리 이동·글리코상 사진",
            desc: "도보 약 12~15분 → 에비스바시 글리코상 사진 → 다자에몬바시 선착장(돈키호테 앞)."
          },
          {
            num: "13",
            time: "18:45-19:30",
            title: "도톤보리 리버 크루즈",
            desc: "18:45 선착장 도착. CLOUD PASS 웹 티켓 QR 제시(교환 불필요). 19:00 탑승, 약 20분.",
            highlight: true,
            tag: "QR 탑승"
          },
          {
            num: "14",
            time: "19:30-20:30",
            title: "도톤보리 저녁 식사",
            desc: "크루즈 하선 후 도톤보리 인근에서 저녁 식사."
          },
          {
            num: "15",
            time: "20:30-22:00",
            title: "드럭스토어·돈키호테",
            desc: "화장품 쇼핑 후 여유가 있으면 돈키호테. 면세용 여권 원본·쿠폰 지참, 밀봉 포장은 출국 전 개봉 금지."
          },
          {
            num: "16",
            time: "22:00 이후",
            title: "DEL style 오사카 신사이바시 복귀",
            desc: "숙소 복귀 후 휴식."
          }
        ]
      }
    ]
  },
  {
    id: "day-5",
    tabLabel: "1월 14일(5일차)",
    shortSub: "USJ 익스프레스7",
    dayCode: "DAY 05 · 01.14",
    kanji: "USJ",
    title: "마리오 월드에서 호그와트의 밤까지",
    dateText: "2027년 1월 14일 목요일 · 유니버설 스튜디오 재팬 · 익스프레스 7",
    route: ["신사이바시", "유니버설시티", "닌텐도 월드", "해리포터", "시티워크"],
    sourceNote: "출처: 공유 구글시트 '1월 14일' 일정표 · 붉은색 카드는 시간 지정 익스프레스 및 입장 시간 기준.",
    sections: [
      {
        kanjiNum: "一",
        heading: "입장부터 마리오 카트까지",
        items: [
          {
            num: "01",
            time: "08:00-08:45",
            title: "숙소 → 유니버설시티역",
            desc: "요쓰바시역 → 니시우메다역 → JR 오사카역 환승 → JR 유메사키선 유니버설시티역."
          },
          {
            num: "02",
            time: "08:45-09:15",
            title: "입장·앱 준비·글로브 사진",
            desc: "입장권·익스프레스 QR 준비, USJ 앱 확인. 입구 바깥 유니버설 글로브에서 사진."
          },
          {
            num: "03",
            time: "09:15-09:55",
            title: "할리우드 드림 - 더 라이드",
            desc: "익스프레스 7 선택 라이드. 입장 후 가까운 할리우드 구역에서 먼저 탑승.",
            highlight: true,
            tag: "익스프레스 7"
          },
          {
            num: "04",
            time: "09:55-11:30",
            title: "해리 포터 구역 탐험",
            desc: "포비든 저니 익스프레스 → 호그와트 성 → 호그스미드·버터맥주·올리밴더스·허니듀크."
          },
          {
            num: "05",
            time: "11:30-12:40",
            title: "스리 브룸스틱스 점심",
            desc: "붐비기 전 이른 점심. 호그와트 성이 보이는 야외 테라스는 자리가 있을 때."
          },
          {
            num: "06",
            time: "12:40-13:45",
            title: "죠스 & 아미티 빌리지",
            desc: "죠스는 일반 대기가 짧을 때만. 길면 상어 포토존만 보고 13:30~13:40 닌텐도 월드 입구 도착 우선."
          },
          {
            num: "07",
            time: "13:45-14:00",
            title: "파워업 밴드·입장 대기",
            desc: "USJ 앱에 밴드 연동. 코인·스탬프 적립 준비 후 입구에서 대기."
          },
          {
            num: "08",
            time: "14:00-14:30",
            title: "마리오 카트: 쿠파의 도전장",
            desc: "구역 입장권은 14:00~15:00. 14:00에 입장해 마리오 카트 지정 탑승부터.",
            highlight: true,
            tag: "지정 시간"
          }
        ]
      },
      {
        kanjiNum: "二",
        heading: "닌텐도 월드에서 시티워크까지",
        items: [
          {
            num: "09",
            time: "14:30-15:00",
            title: "요시 어드벤처",
            desc: "마리오 카트 하차 후 바로 이동. 지정 탑승하며 닌텐도 월드 전경 감상.",
            highlight: true,
            tag: "지정 시간"
          },
          {
            num: "10",
            time: "15:00-15:30",
            title: "동키콩의 크레이지 트램카",
            desc: "요시 하차 후 동키콩 컨트리로 이동해 지정 탑승.",
            highlight: true,
            tag: "지정 시간"
          },
          {
            num: "11",
            time: "15:30-17:20",
            title: "닌텐도 월드 자유시간",
            desc: "열쇠 3개 미니게임·쿠파 주니어 보스전, 동키콩 구역, 요시 간식·굿즈·야경. 퇴장 후 재입장 불가."
          },
          {
            num: "12",
            time: "17:20-18:20",
            title: "미니언 메이헴·파크 구경",
            desc: "시간 미지정 익스프레스. 라이드 먼저, 굿즈·사진은 나중에. 밀리면 18:20 지정 미션 우선."
          },
          {
            num: "13",
            time: "18:20-18:50",
            title: "미니언 메이헴 미션: 대악당이 되는 길",
            desc: "미니언 파크에서 지정 시간에 익스프레스 탑승.",
            highlight: true,
            tag: "지정 시간"
          },
          {
            num: "14",
            time: "18:50-20:00",
            title: "호그와트 야경·마무리 쇼핑",
            desc: "성 야경과 사진 → 입구 기념품 숍 → 퇴장. 폐장은 당일 운영시간 기준."
          },
          {
            num: "15",
            time: "20:00-21:15",
            title: "유니버설 시티워크 저녁",
            desc: "파크 앞 시티워크에서 규카츠·회전초밥·타코야키 등 저녁 식사."
          },
          {
            num: "16",
            time: "21:15-22:00",
            title: "신사이바시 숙소 복귀",
            desc: "유니버설시티역 → JR 오사카역 → 니시우메다역 → 요쓰바시역 → 숙소 도보 3분."
          }
        ]
      }
    ]
  },
  {
    id: "day-6",
    tabLabel: "1월 15일(6일차)",
    shortSub: "쇼핑·라피트·귀국",
    dayCode: "DAY 06 · 01.15",
    kanji: "帰国",
    title: "오사카의 마지막 아침, 집으로",
    dateText: "2027년 1월 15일 금요일",
    route: ["신사이바시", "난바", "간사이공항"],
    sourceNote: "출처: 공유 구글시트 '1월 15일' 일정표 · 라피트 및 항공편 시간은 실제 예약 기준.",
    sections: [
      {
        kanjiNum: "一",
        heading: "신사이바시에서 난바까지",
        items: [
          {
            num: "01",
            time: "08:30-09:45",
            title: "기상·캐리어 정리",
            desc: "화장품·면세품과 위탁할 액체류 정리."
          },
          {
            num: "02",
            time: "09:45-10:00",
            title: "체크아웃·짐 맡기기",
            desc: "DEL style 오사카 신사이바시 프런트에 캐리어 보관."
          },
          {
            num: "03",
            time: "10:00-10:55",
            title: "파르코 치이카와랜드",
            desc: "신사이바시 파르코 6층. 시간이 남으면 바로 옆 다이마루 구경."
          },
          {
            num: "04",
            time: "10:55-11:25",
            title: "난바 이동·이른 점심",
            desc: "일찍 여는 식당을 미리 정해두고, 대기가 길면 포장이나 간단한 식사로."
          },
          {
            num: "05",
            time: "11:30-12:45",
            title: "잔파라 아이폰 미니 비교·구매",
            desc: "오사카본점 → 난바점. 첫 매장에서 구매가 길어지면 두 번째는 생략하고 12:45 출발."
          }
        ]
      },
      {
        kanjiNum: "二",
        heading: "캐리어를 찾아 공항으로",
        items: [
          {
            num: "06",
            time: "12:45-13:35",
            title: "캐리어 수령 → 난카이 난바역",
            desc: "신사이바시 숙소 프런트에서 짐을 찾아 이동. 13:30~13:35 역 도착 목표."
          },
          {
            num: "07",
            time: "13:35-14:00",
            title: "라피트 탑승 준비",
            desc: "필요 시 티켓 교환 후 승강장 이동."
          },
          {
            num: "08",
            time: "14:00-14:40",
            title: "라피트 → 간사이공항",
            desc: "난카이 난바에서 출발. 실제 예약 열차 시간 우선.",
            highlight: true,
            tag: "예약 열차"
          },
          {
            num: "09",
            time: "14:40 이후",
            title: "출국 수속·면세 쇼핑",
            desc: "터미널 확인 → 수하물 위탁·출국 심사 → 여유가 있으면 쇼핑. 게이트 이동은 탑승권 안내 우선."
          },
          {
            num: "10",
            time: "17:35-19:35",
            title: "귀국 항공편",
            desc: "간사이공항에서 출발해 한국 도착.",
            highlight: true,
            tag: "귀국편"
          }
        ]
      }
    ]
  }
];

const STORAGE_KEY = "osaka_dokyo_trip_attachments_v1";

let activeDayId = "day-1";
let store = loadStore();

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load localStorage:", e);
  }
  return {};
}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (e) {
    alert("저장 공간이 부족합니다. 일부 큰 사진을 삭제하거나 JSON으로 백업해 주세요.");
  }
}

function getDayData(dayId) {
  if (!store[dayId]) {
    store[dayId] = { links: [], photos: [] };
  }
  if (!Array.isArray(store[dayId].links)) {
    store[dayId].links = [];
  }
  if (!Array.isArray(store[dayId].photos)) {
    store[dayId].photos = [];
  }
  return store[dayId];
}

function getDaySteps(day) {
  return day.sections.flatMap((section) =>
    section.items.map((item) => ({
      num: item.num,
      time: item.time,
      title: item.title
    }))
  );
}

function sanitizeUrl(url) {
  const trimmed = String(url || "").trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "#";
}

// DOM Elements
const dayTabsEl = document.getElementById("dayTabs");
const dayHeroEl = document.getElementById("dayHero");
const itineraryGridEl = document.getElementById("itineraryGrid");
const daySourceNoteEl = document.getElementById("daySourceNote");
const attachmentsTitleEl = document.getElementById("attachmentsTitle");
const linkFormEl = document.getElementById("linkForm");
const linkStepSelectEl = document.getElementById("linkStepSelect");
const linkUrlInputEl = document.getElementById("linkUrlInput");
const linkTitleInputEl = document.getElementById("linkTitleInput");
const linkListEl = document.getElementById("linkList");
const linkCountEl = document.getElementById("linkCount");
const photoDropzoneEl = document.getElementById("photoDropzone");
const photoFileInputEl = document.getElementById("photoFileInput");
const photoGalleryEl = document.getElementById("photoGallery");
const photoCountEl = document.getElementById("photoCount");
const exportDataBtnEl = document.getElementById("exportDataBtn");
const importDataInputEl = document.getElementById("importDataInput");

// Lightbox Elements
const lightboxEl = document.getElementById("lightbox");
const lightboxImgEl = document.getElementById("lightboxImg");
const lightboxCaptionEl = document.getElementById("lightboxCaption");
const lightboxCloseEl = document.getElementById("lightboxClose");

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function buildStepOptionsHtml(steps, selectedNum = "") {
  const opts = [`<option value="">일정 연결 안 함 (날짜 공통 메모)</option>`];
  steps.forEach((step) => {
    const selected = step.num === selectedNum ? "selected" : "";
    opts.push(
      `<option value="${escapeHtml(step.num)}" ${selected}>${escapeHtml(step.num)} · ${escapeHtml(step.title)}</option>`
    );
  });
  return opts.join("");
}

function renderLinkStepSelect(preserveValue = false) {
  if (!linkStepSelectEl) return;
  const day = TRIP_DAYS.find((d) => d.id === activeDayId) || TRIP_DAYS[0];
  const steps = getDaySteps(day);
  const prev = preserveValue ? linkStepSelectEl.value : "";
  const validPrev = steps.some((s) => s.num === prev) ? prev : "";
  linkStepSelectEl.innerHTML = buildStepOptionsHtml(steps, validPrev);
}

function openAddLinkForStep(stepNum) {
  if (!linkStepSelectEl || !linkFormEl) return;
  linkStepSelectEl.value = stepNum;
  linkFormEl.scrollIntoView({ behavior: "smooth", block: "center" });
  linkFormEl.classList.remove("is-flashing");
  // Trigger reflow to replay flash animation
  void linkFormEl.offsetWidth;
  linkFormEl.classList.add("is-flashing");
  setTimeout(() => {
    linkUrlInputEl.focus({ preventScroll: true });
  }, 280);
}

function renderTabs() {
  dayTabsEl.innerHTML = TRIP_DAYS.map((day, idx) => {
    const isActive = day.id === activeDayId;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="day-tab ${isActive ? "active" : ""}"
        data-day-id="${day.id}"
      >
        <span class="day-tab-badge">0${idx + 1}</span>
        <span class="day-tab-label">${escapeHtml(day.tabLabel)}</span>
        <span class="day-tab-sub">${escapeHtml(day.shortSub)}</span>
      </button>
    `;
  }).join("");

  dayTabsEl.querySelectorAll(".day-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectDay(btn.dataset.dayId);
    });
  });
}

function renderDayContent() {
  const day = TRIP_DAYS.find((d) => d.id === activeDayId) || TRIP_DAYS[0];
  const dayData = getDayData(activeDayId);

  // Hero
  dayHeroEl.setAttribute("data-kanji", day.kanji);
  const routeHtml = day.route
    .map((place, i) =>
      i < day.route.length - 1
        ? `<span>${escapeHtml(place)}</span><span class="route-arrow">→</span>`
        : `<span>${escapeHtml(place)}</span>`
    )
    .join("");

  dayHeroEl.innerHTML = `
    <div class="day-hero-top">
      <span class="day-code">${escapeHtml(day.dayCode)}</span>
      <span class="day-date-text">${escapeHtml(day.dateText)}</span>
    </div>
    <h2 class="day-title">${escapeHtml(day.title)}</h2>
    <div class="route-bar" aria-label="이동 동선">${routeHtml}</div>
  `;

  // Itinerary 2-column grid
  itineraryGridEl.innerHTML = day.sections
    .map((section) => {
      const cardsHtml = section.items
        .map((item) => {
          const highlightClass = item.highlight ? "is-highlight" : "";
          const tagHtml = item.tag
            ? `<span class="step-tag">${escapeHtml(item.tag)}</span>`
            : "";
          const stepLinks = dayData.links.filter((l) => l.stepNum === item.num);
          const stepLinksHtml =
            stepLinks.length > 0
              ? `
                <div class="step-links" aria-label="첨부된 링크">
                  ${stepLinks
                    .map(
                      (link) => `
                        <span class="step-link-pill">
                          <a
                            class="step-link-chip"
                            href="${escapeHtml(sanitizeUrl(link.url))}"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="${escapeHtml(link.url)}"
                          >
                            <span class="step-link-icon" aria-hidden="true">↗</span>
                            <span class="step-link-text">${escapeHtml(link.title || link.url)}</span>
                          </a>
                          <button
                            type="button"
                            class="step-link-detach"
                            data-detach-link="${escapeHtml(link.id)}"
                            aria-label="일정에서 링크 연결 해제"
                            title="일정 연결 해제"
                          >✕</button>
                        </span>
                      `
                    )
                    .join("")}
                </div>
              `
              : "";
          return `
            <article class="step-card ${highlightClass}" id="step-card-${escapeHtml(item.num)}">
              <div class="step-badge">${escapeHtml(item.num)}</div>
              <div class="step-body">
                <div class="step-meta">
                  <div class="step-meta-left">
                    <span class="step-time">${escapeHtml(item.time)}</span>
                    ${tagHtml}
                  </div>
                  <button
                    type="button"
                    class="step-add-link-btn"
                    data-add-link-step="${escapeHtml(item.num)}"
                    title="이 일정에 링크 추가"
                  >＋ 링크</button>
                </div>
                <h3 class="step-title">${escapeHtml(item.title)}</h3>
                ${item.desc ? `<p class="step-desc">${escapeHtml(item.desc)}</p>` : ""}
                ${stepLinksHtml}
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <div class="itinerary-col">
          <div class="section-heading">
            <span class="section-num">${escapeHtml(section.kanjiNum)}</span>
            <h2>${escapeHtml(section.heading)}</h2>
          </div>
          <div class="timeline-list">
            ${cardsHtml}
          </div>
        </div>
      `;
    })
    .join("");

  itineraryGridEl.querySelectorAll("[data-add-link-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openAddLinkForStep(btn.dataset.addLinkStep);
    });
  });

  itineraryGridEl.querySelectorAll("[data-detach-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.detachLink;
      const currentData = getDayData(activeDayId);
      const target = currentData.links.find((l) => l.id === id);
      if (target) {
        delete target.stepNum;
        saveStore();
        renderDayContent();
        renderAttachments();
      }
    });
  });

  daySourceNoteEl.textContent = day.sourceNote;
  attachmentsTitleEl.textContent = `${day.tabLabel} 참고 링크 & 사진`;
}

function renderAttachments() {
  const day = TRIP_DAYS.find((d) => d.id === activeDayId) || TRIP_DAYS[0];
  const steps = getDaySteps(day);
  const data = getDayData(activeDayId);

  // Render Links
  linkCountEl.textContent = `${data.links.length}개`;
  if (data.links.length === 0) {
    linkListEl.innerHTML = `<li class="empty-state">아직 첨부된 링크가 없습니다. 맛집, 지도, 예약 URL을 추가해 보세요.</li>`;
  } else {
    linkListEl.innerHTML = data.links
      .map((link) => {
        const assignedStep = steps.some((s) => s.num === link.stepNum) ? link.stepNum : "";
        return `
      <li class="link-item ${assignedStep ? "is-assigned" : ""}">
        <div class="link-item-main">
          <a class="link-anchor" href="${escapeHtml(sanitizeUrl(link.url))}" target="_blank" rel="noopener noreferrer">
            <span class="link-name">${escapeHtml(link.title || link.url)}</span>
            <span class="link-url">${escapeHtml(link.url)}</span>
          </a>
          <button type="button" class="btn-delete" data-delete-link="${escapeHtml(link.id)}" aria-label="링크 삭제" title="삭제">✕</button>
        </div>
        <div class="link-item-assign">
          <label class="link-assign-label" for="assign_${escapeHtml(link.id)}">일정 연결</label>
          <select
            id="assign_${escapeHtml(link.id)}"
            class="link-step-assign"
            data-assign-link="${escapeHtml(link.id)}"
            aria-label="링크를 연결할 일정 선택"
          >
            ${buildStepOptionsHtml(steps, assignedStep)}
          </select>
          ${
            assignedStep
              ? `<button type="button" class="btn-jump-step" data-jump-step="${escapeHtml(assignedStep)}" title="해당 일정 카드로 이동">보기 ↑</button>`
              : ""
          }
        </div>
      </li>
    `;
      })
      .join("");

    linkListEl.querySelectorAll("[data-delete-link]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.deleteLink;
        const dayData = getDayData(activeDayId);
        dayData.links = dayData.links.filter((l) => l.id !== id);
        saveStore();
        renderDayContent();
        renderAttachments();
      });
    });

    linkListEl.querySelectorAll("[data-assign-link]").forEach((select) => {
      select.addEventListener("change", () => {
        const id = select.dataset.assignLink;
        const stepNum = select.value;
        const dayData = getDayData(activeDayId);
        const target = dayData.links.find((l) => l.id === id);
        if (target) {
          if (stepNum) {
            target.stepNum = stepNum;
          } else {
            delete target.stepNum;
          }
          saveStore();
          renderDayContent();
          renderAttachments();
        }
      });
    });

    linkListEl.querySelectorAll("[data-jump-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = document.getElementById(`step-card-${btn.dataset.jumpStep}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.remove("is-flashing");
          void card.offsetWidth;
          card.classList.add("is-flashing");
        }
      });
    });
  }

  // Render Photos
  photoCountEl.textContent = `${data.photos.length}장`;
  if (data.photos.length === 0) {
    photoGalleryEl.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">아직 첨부된 사진이 없습니다. QR코드나 참고 이미지를 올려보세요.</div>`;
  } else {
    photoGalleryEl.innerHTML = data.photos
      .map(
        (photo) => `
      <div class="photo-card">
        <button type="button" class="photo-thumb-btn" data-open-photo="${photo.id}" aria-label="사진 크게 보기">
          <img src="${photo.dataUrl}" alt="${escapeHtml(photo.caption || photo.name || "첨부 사진")}" />
        </button>
        <div class="photo-card-footer">
          <input
            type="text"
            class="photo-caption-input"
            value="${escapeHtml(photo.caption || "")}"
            placeholder="메모 입력..."
            data-caption-id="${photo.id}"
            maxlength="40"
          />
          <button type="button" class="btn-delete" data-delete-photo="${photo.id}" aria-label="사진 삭제" title="삭제">✕</button>
        </div>
      </div>
    `
      )
      .join("");

    photoGalleryEl.querySelectorAll("[data-open-photo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const photo = data.photos.find((p) => p.id === btn.dataset.openPhoto);
        if (photo) {
          lightboxImgEl.src = photo.dataUrl;
          lightboxCaptionEl.textContent = photo.caption || photo.name || "";
          lightboxEl.hidden = false;
        }
      });
    });

    photoGalleryEl.querySelectorAll("[data-caption-id]").forEach((input) => {
      input.addEventListener("change", () => {
        const photo = data.photos.find((p) => p.id === input.dataset.captionId);
        if (photo) {
          photo.caption = input.value.trim();
          saveStore();
        }
      });
    });

    photoGalleryEl.querySelectorAll("[data-delete-photo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.deletePhoto;
        const dayData = getDayData(activeDayId);
        dayData.photos = dayData.photos.filter((p) => p.id !== id);
        saveStore();
        renderAttachments();
      });
    });
  }
}

function selectDay(dayId) {
  if (!TRIP_DAYS.some((d) => d.id === dayId)) return;
  activeDayId = dayId;
  history.replaceState(null, "", `#${dayId}`);
  renderTabs();
  renderDayContent();
  renderLinkStepSelect(false);
  renderAttachments();
}

// Handle Link Form Submit
linkFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  let url = linkUrlInputEl.value.trim();
  const title = linkTitleInputEl.value.trim();
  const stepNum = linkStepSelectEl ? linkStepSelectEl.value : "";
  if (!url) return;

  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  const newLink = {
    id: `lnk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    url,
    title: title || url.replace(/^https?:\/\//i, "").split("/")[0]
  };
  if (stepNum) {
    newLink.stepNum = stepNum;
  }

  const dayData = getDayData(activeDayId);
  dayData.links.unshift(newLink);

  saveStore();
  linkUrlInputEl.value = "";
  linkTitleInputEl.value = "";
  renderDayContent();
  renderAttachments();

  if (stepNum) {
    const card = document.getElementById(`step-card-${stepNum}`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("is-flashing");
      void card.offsetWidth;
      card.classList.add("is-flashing");
    }
  }
});

// Compress & Resize Image before saving to localStorage
function compressImage(file, maxDim = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handlePhotoFiles(files) {
  const imageFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
  if (imageFiles.length === 0) return;

  const dayData = getDayData(activeDayId);
  for (const file of imageFiles) {
    try {
      const dataUrl = await compressImage(file);
      dayData.photos.push({
        id: `pho_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        caption: file.name.replace(/\.[^.]+$/, ""),
        dataUrl
      });
    } catch (err) {
      console.error("Image compression error:", err);
    }
  }
  saveStore();
  renderAttachments();
}

photoFileInputEl.addEventListener("change", (e) => {
  handlePhotoFiles(e.target.files);
  photoFileInputEl.value = "";
});

photoDropzoneEl.addEventListener("dragover", (e) => {
  e.preventDefault();
  photoDropzoneEl.classList.add("dragover");
});

photoDropzoneEl.addEventListener("dragleave", () => {
  photoDropzoneEl.classList.remove("dragover");
});

photoDropzoneEl.addEventListener("drop", (e) => {
  e.preventDefault();
  photoDropzoneEl.classList.remove("dragover");
  handlePhotoFiles(e.dataTransfer.files);
});

// Lightbox Controls
lightboxCloseEl.addEventListener("click", () => {
  lightboxEl.hidden = true;
  lightboxImgEl.src = "";
});

lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl) {
    lightboxEl.hidden = true;
    lightboxImgEl.src = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightboxEl.hidden) {
    lightboxEl.hidden = true;
    lightboxImgEl.src = "";
  }
});

// Export / Import JSON Backup
exportDataBtnEl.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "osaka-kyoto-trip-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

importDataInputEl.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (parsed && typeof parsed === "object") {
        store = parsed;
        saveStore();
        renderDayContent();
        renderAttachments();
        alert("백업 데이터를 성공적으로 불러왔습니다.");
      }
    } catch (err) {
      alert("올바른 JSON 백업 파일이 아닙니다.");
    }
  };
  reader.readAsText(file);
  importDataInputEl.value = "";
});

// Init from URL hash if present
const initialHash = window.location.hash.replace("#", "");
if (TRIP_DAYS.some((d) => d.id === initialHash)) {
  activeDayId = initialHash;
}

renderTabs();
renderDayContent();
renderLinkStepSelect(false);
renderAttachments();
