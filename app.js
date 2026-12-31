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
            desc: "출발 전 Visit Japan Web 등록을 완료하고 QR코드를 캡처해 두기.",
            photos: [
              {
                caption: "가는 편 탑승권 (SONG/SEUNGBIN)",
                dataUrl: "tickets/flight-outbound-song.png"
              },
              {
                caption: "가는 편 탑승권 (KIM/HYUNSEO)",
                dataUrl: "tickets/flight-outbound-kim.png"
              }
            ]
          },
          {
            num: "02",
            time: "17:00-18:20",
            title: "입국심사 및 수하물 수령",
            desc: "[입국심사 방법]\n1. 여권 + QR코드 준비해서 입국심사장 이동\n2. (있는 공항만) 공동 키오스크에서 여권 + QR코드 스캔, 지문·얼굴 등록\n3. 입국 심사관에게 여권 + QR코드 보여주고 스티커 받기\n4. 위탁 수하물 찾기\n5. 세관 전자신고 단말기에 여권 + 같은 QR코드 스캔 후 게이트로 나가기 끝!\n\n[교통카드 충전 방법]\n1. 제1터미널 2층 연결 통로로 나와 간사이공항역(JR 또는 난카이) 개찰구 앞의 ICOCA 로고가 있는 자동발매기로 이동\n2. 화면 한국어 변경 → ICOCA 구입 → 현금 2,000엔씩 투입해 카드 2장 발급 (보증금 500 + 잔액 1,500)\n3. 카드를 대고 충전 → 현금 투입 후 카드·잔돈 수령\n4. 인당 5,000엔 추가 충전 (총 잔액 6,500엔)\n\n[편의점] ICOCA를 사러 2층으로 올라가는 동선에서는 1층 로손이나 2층 훼미리마트·로손을 이용",
            photos: [
              {
                caption: "Visit Japan Web QR (KIM HYUN SEO)",
                dataUrl: "tickets/visit-japan-qr-kim.png"
              }
            ]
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
            title: "덴노지 도착 · 캐리어 보관",
            desc: "15분 소요. 역 코인로커·짐 보관(3연휴 기간 빈 로커 우선 확보). 미도스지선 덴노지역 서쪽 개찰구(하루카스 방면) 밖 또는 JR 덴노지역 중앙 개찰구·아베노바시역 방면 락커 확인."
          }
        ]
      },
      {
        kanjiNum: "二",
        heading: "오사카 야경에서 호텔까지",
        items: [
          {
            num: "06",
            time: "19:50-20:45",
            title: "하루카스 300 야경 감상",
            desc: "55분 관람(최종 입장 21:30 · 마감 22:00 / 외부 음식 반입 금지). 16층 매표소 티켓 교환·전용 엘리베이터 → 60층 야경 → 58층 야외 정원 → 59층 기념품 숍."
          },
          {
            num: "07",
            time: "20:45-21:35",
            title: "쓰텐카쿠 외관 · 신세카이 산책",
            desc: "왕복 이동 약 23분 포함 · 약 25분 관람(라이트업 통상 23:00 소등). 덴노지공원을 가로질러 도보 이동 후 쓰텐카쿠 네온 야경 촬영 및 신세카이 산책."
          },
          {
            num: "08",
            time: "21:35-22:05",
            title: "덴노지 짐 수령 → 호텔 이동",
            desc: "미도스지선 이용 요도야바시역 이동 + 도보 약 7분(총 약 20분). 덴노지역에서 캐리어를 찾고 신오사카 방면 열차로 요도야바시역 하차."
          },
          {
            num: "09",
            time: "22:05-22:20",
            title: "칸데오 호텔 오사카 더 타워 체크인",
            desc: "체크인 마감 23:59 표기. 프런트 체크인 후 객실에 짐을 내려놓고 가볍게 야경 산책 이동."
          },
          {
            num: "10",
            time: "22:20-22:55",
            title: "요도야바시 · 나카노시마 야경 산책",
            desc: "오사카시 중앙공회당·강변 다리·30층 스카이 테라스 관람(23:00 소등 전)."
          },
          {
            num: "11",
            time: "23:00~",
            title: "편의점 야식 & 31층 스카이스파",
            desc: "호텔 인근 편의점 쇼핑 후 객실 휴식 · 31층 스카이스파(익일 09:00 마감)."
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
            time: "08:30-09:00",
            title: "칸데오 호텔 체크아웃 → JR 오사카역",
            desc: "30분(약 1.2km, 버스 약 10분). ※ 1/11(월) 호텔 정전 점검(12:00–24:00)으로 체크아웃이 10:00로 앞당겨지며 조식(06:30–09:30, L.O. 09:00), 스카이스파(09:00 마감), 당일 짐 보관이 제한되므로 08:15 전 식사·준비를 마치세요."
          },
          {
            num: "02",
            time: "09:00-10:00",
            title: "JR 신쾌속 + 사가노선 → 우메코지 카덴쇼",
            desc: "60분(교토역 1회 환승). JR 오사카역 → 교토역 → JR 사가노선(31~33번 승강장, 보라색 표지판) 환승 → 우메코지교토니시역 하차."
          },
          {
            num: "03",
            time: "10:00-10:15",
            title: "교토 우메코지 카덴쇼 짐 보관",
            desc: "15분(체크인 전 프런트 무료 보관 후 보관 번호표 수령)."
          },
          {
            num: "04",
            time: "10:15-10:55",
            title: "JR 사가노선 아라시야마 → 치쿠린 입구",
            desc: "40분(역 도보 6분 + 열차 약 14분 + 도보 약 14분). 사가아라시야마역 하차 후 남쪽 출구(도게츠교·치쿠린 방면) 이동."
          },
          {
            num: "05",
            time: "10:55-12:00",
            title: "치쿠린 · 노노미야 신사 · 기찻길 촬영",
            desc: "65분 소요. 노노미야 건널목에서는 차단기 바깥 안전 구역에서만 촬영하세요.\n기찻길 포토존은 지도에 '노노미야 신사'를 검색하면 됨. (사가노 트로코 열차는 동절기 운휴: 2027/1/1–2/28, 전 역 구내 출입 금지)"
          },
          {
            num: "06",
            time: "12:00-12:45",
            title: "텐류지(천룡사) 소겐치 정원 관람",
            desc: "45분(노노미야→북문 도보 약 3분, 정문 퇴장 · 정원 관람료 500엔, 본당 내부 +300엔). 오전 열차를 놓쳐 일정이 밀리면 치쿠린 촬영 시간을 5~10분 줄이고 12:05 전 북문 입장 권장."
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
            title: "타이쇼 하나나 점심 식사 (13:00 예약)",
            desc: "예약자: 송승빈 / 전화번호: 080-5482-7047. 12:45–12:55 이동·대기(예약 시간 10분 늦으면 자동 취소).",
            highlight: true,
            tag: "13:00 예약"
          },
          {
            num: "08",
            time: "14:10-16:40",
            title: "도게츠교 & 상점가 + 녹차(말차) 카페",
            desc: "1월 11일 교토 일몰(17:06) 전 여유 산책. 아라비카 % 응커피·빵과 에스프레소와 정원 등 휴식 후 란덴 아라시야마역 기모노 포레스트 점등 관람."
          },
          {
            num: "09",
            time: "16:40-17:25",
            title: "아라시야마 → 교토역",
            desc: "실제 JR 약 32분(배차·이동 여유 포함). 기모노 포레스트에서 사가아라시야마역 도보 이동 후 JR 사가노선 탑승."
          },
          {
            num: "10",
            time: "17:25-19:30",
            title: "교토역 스카이웨이 야경 & 저녁 식사",
            desc: "10층 스카이웨이 일루미네이션 17:00–22:00 점등(옥상 대공광장은 공사 폐쇄 중). 같은 층 교토 라멘 코지 또는 교토역 식당가 저녁 식사."
          },
          {
            num: "11",
            time: "19:30-20:20",
            title: "교토 우메코지 카덴쇼 복귀 & 체크인",
            desc: "교토역에서 열차 1정거장 + 도보 약 8분. 프런트 보관 번호표 제시 후 짐 수령·체크인, 1층 유카타 코너에서 유카타 먼저 선점."
          },
          {
            num: "12",
            time: "20:30-23:30",
            title: "유카타 · 야식 라멘 · 심야 전세탕",
            desc: "무료 야식 라멘 22:00–23:00(2층 산시안) + 5개 테마 무료 전세탕 및 대욕장 온천욕 + 무료 아이스크림/야쿠르트 시식."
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
            time: "09:40-11:15",
            title: "산넨자카·니넨자카 산책",
            desc: "옛 골목을 따라 내려오며 사진 촬영과 기념품 구경. 점심 피크 전 이동을 위해 15분 일찍 마무리."
          },
          {
            num: "04",
            time: "11:15-12:45",
            title: "교토가츠규 시미즈 고죠자카점 점심",
            desc: "GYUKATSU Kyoto Katsugyu Kiyomizu Gojozaka (10:00 오픈, 예약 없이 일찍 방문). 대기가 길면 기온 야사카점 등 대안."
          },
          {
            num: "05",
            time: "12:45-13:45",
            title: "니넨자카 골목 → 다도 장소",
            desc: "근처를 둘러보고 예약 안내에서 Flower Teahouse 지점을 확인해 13:45까지 도착."
          },
          {
            num: "06",
            time: "14:00-15:00",
            title: "교토 말차 다도 체험",
            desc: "Flower Teahouse에서 말차를 직접 저어 보고 화과자 맛보기. 실제 체험 시각은 예약 확인서 기준.\n주소: 349-12 Masuyacho, Higashiyamaku Kyoto 605-0826 (니넨자카 Flower Teahouse)",
            highlight: true,
            tag: "예약 체험",
            links: [
              {
                title: "다도 체험 바우처·약도 (CML-T158564892).pdf",
                url: "tickets/kyoto-tea-ceremony-ticket.pdf"
              }
            ],
            photos: [
              {
                caption: "다도 예약 확인서 (CML-112480102)",
                dataUrl: "tickets/kyoto-tea-ceremony.png"
              }
            ]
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
            time: "16:30-17:30",
            title: "야사카 신사 제등 야경 → 기온시조 이동",
            desc: "해 질 무렵 야사카 신사 제등을 감상한 뒤 17:15쯤 기온시조역 쪽으로 이동."
          },
          {
            num: "09",
            time: "17:30-19:00",
            title: "고쿠 스키야키 저녁 식사 (기온시조점)",
            desc: "WAGYU SUKIYAKI ～GOKU～ 교토 기온시조점 (TableCheck 예약 완료 · 15분 이상 지각 시 취소 주의).",
            highlight: true,
            tag: "17:30 예약",
            links: [
              {
                title: "고쿠 스키야키 예약 확인 (TableCheck DM6VFS)",
                url: "https://www.tablecheck.com/ko/reservation/DM6VFS"
              }
            ]
          },
          {
            num: "10",
            time: "19:00-20:15",
            title: "기온 시라카와·시조대교·폰토초 야경 산책",
            desc: "식후 소화 겸 시라카와 물길, 가모강, 폰토초 골목 야경 산책."
          },
          {
            num: "11",
            time: "20:15-21:45",
            title: "이자카야 안지 야식 (후야초 아야노코지점)",
            desc: "어항 직송 해산물 이자카야 (17:00~25:00, 핫페퍼 등 웹 예약 가능). 야식 라멘을 위해 1~2접시 가볍게. 만석 시 인근 이자카야 이용."
          },
          {
            num: "12",
            time: "21:45-22:10",
            title: "교토 우메코지 카덴쇼 복귀",
            desc: "늦은 시간이라 시조 가와라마치 쪽에서 택시 이동 추천(약 10~15분)."
          },
          {
            num: "13",
            time: "22:10 이후",
            title: "유카타·야식 라멘·온천 휴식",
            desc: "22:10 유카타 환복 → 22:20~22:45 2층 산시안 무료 야식 라멘(22:00~23:00) → 22:45 이후 전세탕·대욕장. 다음 날 체크아웃 대비 캐리어 정리."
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
            desc: "긴테쓰 특급 아오니요시(10:55 출발 → 11:30 도착, 1호차 6A·6B).\n1. 결제: 기본 운임 760엔 교통카드로 찍기\n2. 이동: 우메코지교토니시역 JR 탑승 → 교토역 서개찰구(西改札口) 나와 긴테쓰 이동 → 전광판 확인 후 특급 승강장(보통 2번, 티켓 표기 1번 확인)\n3. 표 확인 사이트: (56561, keobook2) 아래 링크 참고\n4. 무료 승차 기념카드·간식은 출발 직후 2호차 카운터",
            highlight: true,
            tag: "아오니요시",
            links: [
              {
                title: "긴테쓰 특급권 확인 사이트 (56561 / keobook2)",
                url: "https://www.ticket.kintetsu.co.jp/vs/en/T/TZZ/TZZ10.do?op=tDisplayVisitorMenu"
              }
            ],
            photos: [
              {
                caption: "긴테쓰 특급 아오니요시 티켓 (A56561)",
                dataUrl: "tickets/kintetsu-aoniyoshi.png"
              }
            ]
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
            time: "15:40-17:45",
            title: "신사이바시 쇼핑",
            desc: "파르코 6층·다이마루 9층 애니 구경 → 아메리카무라 간식·편집숍 → 신사이바시스지 로드숍·드럭스토어."
          },
          {
            num: "11",
            time: "17:45-18:05",
            title: "숙소 복귀·쇼핑 짐 보관",
            desc: "신사이바시에서 도보 약 3~5분. 쇼핑한 물건을 숙소에 두고 가볍게 정비."
          },
          {
            num: "12",
            time: "18:05-18:45",
            title: "도톤보리 이동·글리코상·와나카 타코야끼",
            desc: "도보 약 12~15분 → 에비스바시 글리코상 사진 → 타코야끼 도우라쿠 와나카 도톤보리점 간식 → 다자에몬바시 선착장(돈키호테 앞) 18:45 도착."
          },
          {
            num: "13",
            time: "18:45-19:30",
            title: "도톤보리 리버 크루즈",
            desc: "18:45 선착장 도착. CLOUD PASS 웹 티켓 QR 제시(교환 불필요). 19:00 탑승, 약 20분.",
            highlight: true,
            tag: "QR 탑승",
            links: [
              {
                title: "도톤보리 리버 크루즈 입장권 (CLOUD PASS)",
                url: "https://cloud-pass.jp/tp/ticket/access/V4xbo6tg9yGcIh0QQrD33wpieLjjWsLu8HxfkwewSz7L7JiY4cn8ddv3lX1d8Bhf"
              }
            ]
          },
          {
            num: "14",
            time: "19:30-21:00",
            title: "스시 사카바 사시스 저녁 식사",
            desc: "크루즈 하선 직후 난바워크 3번가(도보 5~7분)로 바로 이동. 예약 불가·현장 웨이팅만 가능(음식 라스트 오더 21:00 / 마감 22:00).\n※ 대기가 너무 길면 2안도 생각하기."
          },
          {
            num: "15",
            time: "21:00-22:15",
            title: "드럭스토어·돈키호테",
            desc: "화장품 쇼핑 후 여유가 있으면 돈키호테. 면세용 여권 원본·쿠폰 지참, 밀봉 포장은 출국 전 개봉 금지."
          },
          {
            num: "16",
            time: "22:15-22:50",
            title: "킨류라멘 야식",
            desc: "킨류라멘 도톤보리 본점(24시간 영업)에서 라멘 야식."
          },
          {
            num: "17",
            time: "22:50 이후",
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
            desc: "입장권·익스프레스 QR 준비, USJ 앱 확인. 입구 바깥 유니버설 글로브에서 사진.",
            links: [
              {
                title: "USJ 1-Day 스튜디오 패스 (입장권 2매).pdf",
                url: "tickets/usj-1day-pass.pdf"
              },
              {
                title: "USJ 익스프레스 패스 7 바우처.pdf",
                url: "tickets/usj-express-7.pdf"
              }
            ]
          },
          {
            num: "03",
            time: "09:15-09:55",
            title: "할리우드 드림 - 더 라이드",
            desc: "익스프레스 7 선택 라이드. 입장 후 가까운 할리우드 구역에서 먼저 탑승.\n[할리우드 구역 추천 간식] 캐릭터 츄러스·팝콘통, 비버리힐즈 블랑제리(케이크·샌드위치).",
            highlight: true,
            tag: "익스프레스 7"
          },
          {
            num: "04",
            time: "09:55-11:30",
            title: "해리 포터 구역 탐험",
            desc: "포비든 저니 익스프레스 → 호그와트 성 → 호그스미드·버터맥주·올리밴더스·허니듀크.\n[해리포터 구역 추천 간식] 버터맥주(1월엔 따뜻한 핫 버터맥주 추천!), 허니듀크 개구리 초콜릿·온갖 맛이 나는 젤리.",
          },
          {
            num: "05",
            time: "11:30-12:40",
            title: "스리 브룸스틱스 점심",
            desc: "붐비기 전 이른 점심. 호그와트 성이 보이는 야외 테라스는 자리가 있을 때.\n[추천 메뉴] 로티서리 스모크 치킨 & 포크립(인기 1순위), 스모크 치킨 & 셰퍼즈 파이, 피시 앤 칩스 / 음료: 핫 버터맥주."
          },
          {
            num: "06",
            time: "12:40-13:45",
            title: "죠스 & 아미티 빌리지",
            desc: "죠스는 일반 대기가 짧을 때만. 길면 상어 포토존만 보고 13:30~13:40 닌텐도 월드 입구 도착 우선.\n[아미티 구역 추천 간식] 죠스 핫도그, 상어고기 너겟(샤크 너겟), 스낵 카트 츄러스.",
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
            desc: "열쇠 3개 미니게임·쿠파 주니어 보스전, 동키콩 구역, 요시 간식·굿즈·야경. 퇴장 후 재입장 불가.\n[닌텐도·동키콩 구역 추천 간식] 요시 스낵 아일랜드(등껍질 야키소바 칼초네·요시 라씨), 동키콩(DK 크래시 선데·DK 와일드 핫도그), 피트 스톱 팝콘(카라멜 피치·버섯 크림).",
          },
          {
            num: "12",
            time: "17:20-18:20",
            title: "미니언 메이헴·파크 구경",
            desc: "시간 미지정 익스프레스. 라이드 먼저, 굿즈·사진은 나중에. 밀리면 18:20 지정 미션 우선.\n[미니언 파크 추천 간식] 미니언 쿠키 샌드(딜리셔스 미!), 미니언 호빵(만쥬), 바나나 팝콘.",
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
            time: "10:00-10:45",
            title: "이치란 신사이바시점 (이른 점심)",
            desc: "09:55 매장 앞 도착·대기 후 10:00 오픈 입장."
          },
          {
            num: "04",
            time: "10:45-11:25",
            title: "파르코 치이카와랜드",
            desc: "신사이바시 파르코 6층. 시간이 남으면 바로 옆 다이마루 구경. (금요일 신상품 발매일엔 입장 제한·대기가 있을 수 있어 4일차에 미리 방문 권장)"
          },
          {
            num: "05",
            time: "11:25-12:45",
            title: "난바 이동 · 잔파라 아이폰 미니 비교·구매",
            desc: "난바 이동 후 오사카본점 → 난바점. 첫 매장에서 구매가 길어지면 두 번째는 생략하고 12:45 출발."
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
            tag: "귀국편",
            photos: [
              {
                caption: "귀국 편 탑승권 (SONG/SEUNGBIN)",
                dataUrl: "tickets/flight-return-song.png"
              },
              {
                caption: "귀국 편 탑승권 (KIM/HYUNSEO)",
                dataUrl: "tickets/flight-return-kim.png"
              }
            ]
          }
        ]
      }
    ]
  }
];

const STORAGE_KEY = "osaka_dokyo_trip_attachments_v1";

let activeDayId = "day-1";
let store = loadStore();
const openStepKeys = new Set();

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

function getStepKey(dayId, itemNum) {
  return `${dayId}__${itemNum}`;
}

function getStepData(stepKey) {
  if (!store.steps) {
    store.steps = {};
  }
  if (!store.steps[stepKey]) {
    store.steps[stepKey] = { links: [], photos: [] };
  }
  return store.steps[stepKey];
}

// DOM Elements
const dayTabsEl = document.getElementById("dayTabs");
const dayHeroEl = document.getElementById("dayHero");
const itineraryGridEl = document.getElementById("itineraryGrid");
const daySourceNoteEl = document.getElementById("daySourceNote");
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

function renderStepAttachmentsHtml(stepKey, defaultLinks = [], defaultPhotos = []) {
  const data = getStepData(stepKey);
  const allLinks = [
    ...defaultLinks.map((link) => ({ ...link, isPreset: true })),
    ...data.links
  ];
  const allPhotos = [
    ...defaultPhotos.map((photo, idx) => ({
      ...photo,
      id: `preset_${stepKey}_${idx}`,
      isPreset: true
    })),
    ...data.photos
  ];

  const linksHtml =
    allLinks.length > 0
      ? `<ul class="step-link-list">
          ${allLinks
            .map(
              (link) => `
            <li class="link-item step-link-item">
              <a class="link-anchor" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
                <span class="link-name">${escapeHtml(link.title || link.url)}</span>
                <span class="link-url">${escapeHtml(link.url)}</span>
              </a>
              ${
                link.isPreset
                  ? ""
                  : `<button type="button" class="btn-delete" data-step-key="${stepKey}" data-delete-link="${link.id}" aria-label="링크 삭제" title="삭제">✕</button>`
              }
            </li>
          `
            )
            .join("")}
        </ul>`
      : "";

  const photosHtml =
    allPhotos.length > 0
      ? `<div class="step-photo-gallery">
          ${allPhotos
            .map(
              (photo) => `
            <div class="photo-card">
              <button type="button" class="photo-thumb-btn" data-step-key="${stepKey}" data-open-photo="${photo.id}" data-photo-src="${escapeHtml(photo.dataUrl)}" data-photo-caption="${escapeHtml(photo.caption || photo.name || "")}" aria-label="사진 크게 보기">
                <img src="${escapeHtml(photo.dataUrl)}" alt="${escapeHtml(photo.caption || photo.name || "첨부 사진")}" />
              </button>
              <div class="photo-card-footer">
                ${
                  photo.isPreset
                    ? `<span class="photo-caption-text">${escapeHtml(photo.caption || "")}</span>`
                    : `<input
                        type="text"
                        class="photo-caption-input"
                        value="${escapeHtml(photo.caption || "")}"
                        placeholder="메모 입력..."
                        data-step-key="${stepKey}"
                        data-caption-id="${photo.id}"
                        maxlength="40"
                      />
                      <button type="button" class="btn-delete" data-step-key="${stepKey}" data-delete-photo="${photo.id}" aria-label="사진 삭제" title="삭제">✕</button>`
                }
              </div>
            </div>
          `
            )
            .join("")}
        </div>`
      : "";

  const isEmpty = allLinks.length === 0 && allPhotos.length === 0;

  return `
    <div class="step-attachments ${isEmpty ? "is-empty" : ""}" data-drop-step="${stepKey}">
      <div class="step-attach-bar">
        <span class="step-attach-label">첨부 링크 · 사진</span>
        <div class="step-attach-actions">
          <button type="button" class="btn-step-attach" data-toggle-link-form="${stepKey}">+ 링크 추가</button>
          <label class="btn-step-attach">
            + 사진 추가
            <input type="file" accept="image/*" multiple hidden data-step-photo-input="${stepKey}" />
          </label>
        </div>
      </div>

      <form class="step-link-form" data-step-link-form="${stepKey}" hidden>
        <input
          type="url"
          class="input-field"
          name="url"
          placeholder="https://... (예약 확인, 지도, 메뉴 링크)"
          required
        />
        <div class="step-link-form-row">
          <input
            type="text"
            class="input-field"
            name="title"
            placeholder="링크 제목 또는 메모 (선택)"
            maxlength="80"
          />
          <button type="submit" class="btn-primary">추가</button>
        </div>
      </form>

      ${linksHtml}
      ${photosHtml}
    </div>
  `;
}

function renderDayContent() {
  const day = TRIP_DAYS.find((d) => d.id === activeDayId) || TRIP_DAYS[0];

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
          const stepKey = getStepKey(day.id, item.num);
          const stepData = getStepData(stepKey);
          const defaultLinks = Array.isArray(item.links) ? item.links : [];
          const defaultPhotos = Array.isArray(item.photos) ? item.photos : [];
          const totalLinksCount = defaultLinks.length + stepData.links.length;
          const totalPhotosCount = defaultPhotos.length + stepData.photos.length;
          const isOpen = openStepKeys.has(stepKey);
          const highlightClass = item.highlight ? "is-highlight" : "";
          const tagHtml = item.tag
            ? `<span class="step-tag">${escapeHtml(item.tag)}</span>`
            : "";

          const attachBadges = [];
          if (totalLinksCount > 0) {
            attachBadges.push(`<span class="step-attach-badge">링크 ${totalLinksCount}</span>`);
          }
          if (totalPhotosCount > 0) {
            attachBadges.push(`<span class="step-attach-badge">사진 ${totalPhotosCount}</span>`);
          }

          return `
            <article class="step-card ${highlightClass} is-collapsible ${isOpen ? "is-open" : ""}" data-step-key="${stepKey}">
              <button
                type="button"
                class="step-trigger"
                aria-expanded="${isOpen}"
              >
                <div class="step-badge">${escapeHtml(item.num)}</div>
                <div class="step-body">
                  <div class="step-meta">
                    <span class="step-time">${escapeHtml(item.time)}</span>
                    ${tagHtml}
                    ${attachBadges.join("")}
                  </div>
                  <h3 class="step-title">${escapeHtml(item.title)}</h3>
                </div>
                <span class="step-chevron" aria-hidden="true">▾</span>
              </button>
              <div class="step-desc-wrap" ${isOpen ? "" : "hidden"}>
                ${item.desc ? `<p class="step-desc">${escapeHtml(item.desc)}</p>` : ""}
                ${renderStepAttachmentsHtml(stepKey, defaultLinks, defaultPhotos)}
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

  bindStepEvents();
  daySourceNoteEl.textContent = day.sourceNote;
}

function bindStepEvents() {
  // Accordion toggle
  itineraryGridEl.querySelectorAll(".step-card.is-collapsible .step-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".step-card");
      const stepKey = card.dataset.stepKey;
      const descWrap = card.querySelector(".step-desc-wrap");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      if (isExpanded) {
        openStepKeys.delete(stepKey);
      } else {
        openStepKeys.add(stepKey);
      }

      btn.setAttribute("aria-expanded", String(!isExpanded));
      card.classList.toggle("is-open", !isExpanded);
      if (descWrap) {
        descWrap.hidden = isExpanded;
      }
    });
  });

  // Toggle inline link form
  itineraryGridEl.querySelectorAll("[data-toggle-link-form]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepKey = btn.dataset.toggleLinkForm;
      const form = itineraryGridEl.querySelector(`[data-step-link-form="${stepKey}"]`);
      if (!form) return;
      form.hidden = !form.hidden;
      if (!form.hidden) {
        const urlInput = form.querySelector('input[name="url"]');
        if (urlInput) urlInput.focus();
      }
    });
  });

  // Submit link form
  itineraryGridEl.querySelectorAll("[data-step-link-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const stepKey = form.dataset.stepLinkForm;
      const urlInput = form.querySelector('input[name="url"]');
      const titleInput = form.querySelector('input[name="title"]');
      let url = urlInput.value.trim();
      const title = titleInput.value.trim();
      if (!url) return;

      if (!/^https?:\/\//i.test(url)) {
        url = "https://" + url;
      }

      const stepData = getStepData(stepKey);
      stepData.links.unshift({
        id: `lnk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        url,
        title: title || url.replace(/^https?:\/\//i, "").split("/")[0]
      });

      saveStore();
      renderDayContent();
    });
  });

  // Delete link
  itineraryGridEl.querySelectorAll("[data-delete-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepKey = btn.dataset.stepKey;
      const id = btn.dataset.deleteLink;
      const stepData = getStepData(stepKey);
      stepData.links = stepData.links.filter((l) => l.id !== id);
      saveStore();
      renderDayContent();
    });
  });

  // Upload photos via file input
  itineraryGridEl.querySelectorAll("[data-step-photo-input]").forEach((input) => {
    input.addEventListener("change", (e) => {
      const stepKey = input.dataset.stepPhotoInput;
      handleStepPhotoFiles(stepKey, e.target.files);
      input.value = "";
    });
  });

  // Drag & drop photos onto step attachments
  itineraryGridEl.querySelectorAll("[data-drop-step]").forEach((zone) => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("dragover");
    });
    zone.addEventListener("dragleave", () => {
      zone.classList.remove("dragover");
    });
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("dragover");
      const stepKey = zone.dataset.dropStep;
      handleStepPhotoFiles(stepKey, e.dataTransfer.files);
    });
  });

  // Open photo in lightbox
  itineraryGridEl.querySelectorAll("[data-open-photo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.photoSrc;
      const caption = btn.dataset.photoCaption || "";
      if (src) {
        lightboxImgEl.src = src;
        lightboxCaptionEl.textContent = caption;
        lightboxEl.hidden = false;
      }
    });
  });

  // Update photo caption
  itineraryGridEl.querySelectorAll("[data-caption-id]").forEach((input) => {
    input.addEventListener("change", () => {
      const stepKey = input.dataset.stepKey;
      const stepData = getStepData(stepKey);
      const photo = stepData.photos.find((p) => p.id === input.dataset.captionId);
      if (photo) {
        photo.caption = input.value.trim();
        saveStore();
      }
    });
  });

  // Delete photo
  itineraryGridEl.querySelectorAll("[data-delete-photo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepKey = btn.dataset.stepKey;
      const id = btn.dataset.deletePhoto;
      const stepData = getStepData(stepKey);
      stepData.photos = stepData.photos.filter((p) => p.id !== id);
      saveStore();
      renderDayContent();
    });
  });
}

function selectDay(dayId) {
  if (!TRIP_DAYS.some((d) => d.id === dayId)) return;
  activeDayId = dayId;
  history.replaceState(null, "", `#${dayId}`);
  renderTabs();
  renderDayContent();
}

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

async function handleStepPhotoFiles(stepKey, files) {
  const imageFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
  if (imageFiles.length === 0) return;

  const stepData = getStepData(stepKey);
  for (const file of imageFiles) {
    try {
      const dataUrl = await compressImage(file);
      stepData.photos.push({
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
  renderDayContent();
}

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