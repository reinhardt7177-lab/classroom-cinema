// 한국 비로그인 점검 기록. 주소가 바뀐 작품은 재확인한다.
const playbackCheckedOn = "2026-11-30";
const playbackByUrl = {
  "https://www.youtube.com/watch?v=XHCDlaTXaZM": {
    "status": "played",
    "duration": "23분 21초"
  },
  "https://www.youtube.com/watch?v=QhrMtuLB9QQ": {
    "status": "played",
    "duration": "87분 16초"
  },
  "https://www.youtube.com/watch?v=B1oIDosjKMI": {
    "status": "played",
    "duration": "88분 21초"
  },
  "https://www.youtube.com/watch?v=xsM26U6MNms": {
    "status": "played",
    "duration": "27분 54초"
  },
  "https://www.youtube.com/watch?v=pMws-tnrlYM": {
    "status": "played",
    "duration": "26분 20초"
  },
  "https://www.youtube.com/watch?v=cTYtS1NxoHw": {
    "status": "played",
    "duration": "28분 25초"
  },
  "https://www.youtube.com/watch?v=TvRJO2sXaHk": {
    "status": "played",
    "duration": "27분 33초"
  },
  "https://www.youtube.com/watch?v=Zk4o0tLVJhE": {
    "status": "played",
    "duration": "25분 38초"
  },
  "https://www.youtube.com/watch?v=uIYHhFxVXv8": {
    "status": "played",
    "duration": "29분 56초"
  },
  "https://www.youtube.com/watch?v=S1sgi_Iwe9c": {
    "status": "played",
    "duration": "59분 43초"
  },
  "https://www.youtube.com/watch?v=b6I3XSC3za8": {
    "status": "played",
    "duration": "20분 30초"
  },
  "https://www.youtube.com/watch?v=SxphX0FhXw4": {
    "status": "played",
    "duration": "58분 15초"
  },
  "https://www.youtube.com/watch?v=OF_xsKZghZg": {
    "status": "played",
    "duration": "59분 10초"
  },
  "https://www.youtube.com/watch?v=J0x-Zy-yHgs": {
    "status": "played",
    "duration": "27분 21초"
  },
  "https://www.youtube.com/watch?v=jRGSsialuCQ": {
    "status": "played",
    "duration": "93분 25초"
  },
  "https://www.youtube.com/watch?v=6eTSeKX714M": {
    "status": "played",
    "duration": "117분 10초"
  },
  "https://www.youtube.com/watch?v=xKiuBYPGOu8": {
    "status": "played",
    "duration": "89분 20초"
  },
  "https://www.youtube.com/watch?v=dwTnV5ddZpU": {
    "status": "played",
    "duration": "115분 16초"
  },
  "https://www.youtube.com/watch?v=7CjeENmO8TI": {
    "status": "played",
    "duration": "72분 49초"
  },
  "https://www.youtube.com/watch?v=FmrLNw2QnNg": {
    "status": "played",
    "duration": "28분 21초"
  },
  "https://www.youtube.com/watch?v=pHJAfXUq18M": {
    "status": "played",
    "duration": "34분 49초"
  },
  "https://www.youtube.com/watch?v=3EUBog5_5GU": {
    "status": "played",
    "duration": "36분 36초"
  },
  "https://www.youtube.com/watch?v=TUcXxcpEglA": {
    "status": "played",
    "duration": "21분 58초"
  },
  "https://www.youtube.com/watch?v=L8R6kep46fs": {
    "status": "played",
    "duration": "24분 10초"
  },
  "https://www.youtube.com/watch?v=Jw4WFDq-uUg": {
    "status": "played",
    "duration": "77분 39초"
  },
  "https://www.youtube.com/watch?v=XDv6bue_vUQ": {
    "status": "played",
    "duration": "104분 47초"
  },
  "https://www.netflix.com/watch/81190728": {
    "status": "subscription",
    "duration": "94분"
  },
  "https://www.netflix.com/watch/80993016": {
    "status": "subscription",
    "duration": "122분"
  },
  "https://www.netflix.com/watch/81218917": {
    "status": "subscription",
    "duration": "107분"
  },
  "https://www.netflix.com/watch/81153694": {
    "status": "subscription",
    "duration": "98분"
  },
  "https://www.netflix.com/watch/81399614": {
    "status": "subscription",
    "duration": "109분"
  },
  "https://www.netflix.com/watch/82714535": {
    "status": "subscription",
    "duration": "91분"
  },
  "https://www.netflix.com/watch/60027106": {
    "status": "subscription",
    "duration": "102분"
  },
  "https://www.netflix.com/watch/81107362": {
    "status": "subscription",
    "duration": "90분"
  },
  "https://www.netflix.com/watch/81193166": {
    "status": "subscription",
    "duration": "30분"
  },
  "https://www.netflix.com/watch/80183187": {
    "status": "subscription",
    "duration": "98분"
  },
  "https://www.netflix.com/watch/81309564": {
    "status": "subscription",
    "duration": "96분"
  },
  "https://www.netflix.com/watch/81985167": {
    "status": "subscription",
    "duration": "86분"
  },
  "https://www.netflix.com/watch/81012822": {
    "status": "subscription",
    "duration": "47분"
  },
  "https://www.netflix.com/watch/70272280": {
    "status": "subscription",
    "duration": "93분"
  },
  "https://www.netflix.com/watch/70035036": {
    "status": "subscription",
    "duration": "119분"
  },
  "https://www.netflix.com/watch/81159137": {
    "status": "subscription",
    "duration": "84분"
  },
  "https://www.netflix.com/watch/81018682": {
    "status": "subscription",
    "duration": "119분"
  },
  "https://www.netflix.com/watch/81223025": {
    "status": "subscription",
    "duration": "102분"
  },
  "https://www.netflix.com/watch/81012130": {
    "status": "subscription",
    "duration": "71분"
  },
  "https://www.netflix.com/watch/70106454": {
    "status": "subscription",
    "duration": "101분"
  },
  "https://www.netflix.com/watch/82781288": {
    "status": "subscription",
    "duration": "148분"
  },
  "https://www.netflix.com/watch/70038134": {
    "status": "subscription",
    "duration": "90분"
  },
  "https://www.netflix.com/watch/81212809": {
    "status": "subscription",
    "duration": "107분"
  },
  "https://www.netflix.com/watch/82710848": {
    "status": "subscription",
    "duration": "100분"
  },
  "https://www.netflix.com/watch/80992977": {
    "status": "subscription",
    "duration": "91분"
  },
  "https://www.netflix.com/watch/81349504": {
    "status": "subscription",
    "duration": "첫 회 전체 27분"
  },
  "https://www.netflix.com/watch/81388349": {
    "status": "subscription",
    "duration": "45분"
  },
  "https://www.netflix.com/watch/81507293": {
    "status": "subscription",
    "duration": "첫 회 전체 25분"
  },
  "https://www.netflix.com/watch/81507318": {
    "status": "subscription",
    "duration": "첫 회 전체 31분"
  },
  "https://www.netflix.com/watch/81745658": {
    "status": "subscription",
    "duration": "110분"
  },
  "https://www.netflix.com/watch/80214236": {
    "status": "subscription",
    "duration": "100분"
  },
  "https://www.netflix.com/watch/81199052": {
    "status": "subscription",
    "duration": "95분"
  },
  "https://www.netflix.com/watch/81002813": {
    "status": "subscription",
    "duration": "96분"
  },
  "https://www.netflix.com/watch/81267965": {
    "status": "subscription",
    "duration": "104분"
  },
  "https://www.netflix.com/watch/81058433": {
    "status": "subscription",
    "duration": "32분"
  },
  "https://www.netflix.com/watch/80230507": {
    "status": "subscription",
    "duration": "30분"
  },
  "https://www.netflix.com/watch/81010807": {
    "status": "subscription",
    "duration": "28분"
  },
  "https://www.netflix.com/watch/80218455": {
    "status": "subscription",
    "duration": "122분"
  },
  "https://www.netflix.com/watch/81662920": {
    "status": "subscription",
    "duration": "25분"
  },
  "https://www.netflix.com/watch/81611033": {
    "status": "subscription",
    "duration": "45분"
  },
  "https://www.netflix.com/watch/81611035": {
    "status": "subscription",
    "duration": "45분"
  },
  "https://www.netflix.com/watch/81151926": {
    "status": "subscription",
    "duration": "46분"
  },
  "https://www.netflix.com/watch/80199682": {
    "status": "subscription",
    "duration": "104분"
  },
  "https://www.netflix.com/watch/81749852": {
    "status": "subscription",
    "duration": "97분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-4f2c48ef-b3f9-4422-9feb-011a17ff2afb": {
    "status": "subscription",
    "duration": "122분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-ee6e9e33-4b25-443f-8431-9c6eeeca0dc2": {
    "status": "subscription",
    "duration": "108분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-328b0ec7-6e50-4ead-aa7f-c8bb92e6f08a": {
    "status": "subscription",
    "duration": "114분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-ec9f9fa3-fbae-4a25-b722-12c3b8ab0ef4": {
    "status": "subscription",
    "duration": "96분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-ab7c4e29-04f1-46dd-931a-d43be1ce0f8c": {
    "status": "subscription",
    "duration": "116분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-ce1ccdca-f468-4960-b67c-026b01ba42ab": {
    "status": "subscription",
    "duration": "105분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-8b489955-d30c-45b6-90ee-ae70f92bd431": {
    "status": "subscription",
    "duration": "101분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-fbac23ec-6c2e-43f5-9250-51e64745324d": {
    "status": "subscription",
    "duration": "26분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-6458da6b-6e9c-4507-87bf-0d8a3e04997d": {
    "status": "subscription",
    "duration": "107분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-f28b825f-c207-406b-923a-67f85e6d90e0": {
    "status": "subscription",
    "duration": "102분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-f6174ebf-cb92-453c-a52b-62bb3576e402": {
    "status": "subscription",
    "duration": "89분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-f820c0a3-e646-4b75-8dd1-87f6d776c32b": {
    "status": "subscription",
    "duration": "97분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-280395a4-d5ef-4dd0-bd09-d91c31593d3d": {
    "status": "subscription",
    "duration": "100분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-37b62808-2368-4688-9410-2dcf7461e258": {
    "status": "subscription",
    "duration": "104분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-1898d521-c10f-46ca-b253-432a9eb5416f": {
    "status": "subscription",
    "duration": "97분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-c255a738-ee7f-4569-ba89-acacb6e5cefb": {
    "status": "subscription",
    "duration": "100분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-b97f20aa-510f-4d98-a538-2ae4242d688b": {
    "status": "subscription",
    "duration": "109분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-30c7bfa8-63f8-4bfe-b257-e64fa816c8da": {
    "status": "subscription",
    "duration": "107분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-9d43141c-cba4-4562-bba4-30407312014f": {
    "status": "subscription",
    "duration": "77분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-367ee1b6-1a50-413a-96f6-655175166f38": {
    "status": "subscription",
    "duration": "97분"
  },
  "https://www.disneyplus.com/en-kr/browse/entity-8f08a8df-8b2f-49e1-9130-1e842b90f185": {
    "status": "subscription",
    "duration": "113분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-c99203fc-eeff-4531-a35e-1f558bedce4f": {
    "status": "subscription",
    "duration": "101분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-2c539a37-28e3-4dce-b0e8-b4882fcbbc71": {
    "status": "subscription",
    "duration": "1화 드림 팀 · 21분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-d376ee33-6f33-48cf-99bb-2132c3d8183f": {
    "status": "subscription",
    "duration": "101분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-9f16a71b-8f93-455e-8d40-ae72d3dde6f7": {
    "status": "subscription",
    "duration": "105분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-8ae3cf63-a15a-465e-90d2-25fa32257894": {
    "status": "subscription",
    "duration": "102분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-00cf5fd3-e005-4e42-a50e-989b7c78003f": {
    "status": "subscription",
    "duration": "93분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-72aceacd-23df-4fc2-89fb-0b9595a764ca": {
    "status": "subscription",
    "duration": "115분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-e8896bfa-1052-41f7-ae2e-00255d77cf05": {
    "status": "subscription",
    "duration": "112분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-3c90b85f-ba5e-4351-be87-e625d5706952": {
    "status": "subscription",
    "duration": "93분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-9c1b0ec2-2e4e-4717-89fb-bdf3a45523df": {
    "status": "subscription",
    "duration": "121분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-3799aa63-0b0d-4dc3-a1f8-39fdceacc392": {
    "status": "subscription",
    "duration": "22분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-bc02a959-b59f-4db9-a330-d9c08396051d": {
    "status": "subscription",
    "duration": "22분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-8ebde131-1ca7-4814-87e6-8adbfae3b987": {
    "status": "subscription",
    "duration": "27분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-34a2b7c9-b985-4eee-a4e9-12c96c4096e2": {
    "status": "subscription",
    "duration": "1시간 32분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-0d81bf5b-5d8b-497d-90cd-314cbf9bce4b": {
    "status": "subscription",
    "duration": "1시간 40분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-04c97b72-504b-47f2-9c6f-fe13d9aea82f": {
    "status": "subscription",
    "duration": "1시간 46분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-3f9272e2-33f1-47db-bb2e-9aa2c7c85a96": {
    "status": "subscription",
    "duration": "1시간 48분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-e291d4ea-cd86-4eb2-9f39-20d2b75165ee": {
    "status": "subscription",
    "duration": "1시간 31분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-a21ee2fc-421e-4839-bfcc-0bf2ba815875": {
    "status": "subscription",
    "duration": "1시간 43분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-38ce207f-bd54-4e94-92b9-5854b5a409fe": {
    "status": "subscription",
    "duration": "1시간 44분"
  },
  "https://www.tving.com/contents/M000370553": {
    "status": "subscription",
    "duration": "109분"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-7e233916-607f-49fd-bb04-93e65fcf1a7c": {
    "status": "listing",
    "duration": "82분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-5bee62b5-b71b-4e4a-8a60-7021e8e10c2f": {
    "status": "listing",
    "duration": "113분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-afc32deb-a674-4d4b-a87a-bb2b2bf8ef01": {
    "status": "listing",
    "duration": "96분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/80239482": {
    "status": "listing",
    "duration": "91분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-46e6268f-beb7-496c-86ef-9af4980d62c7": {
    "status": "listing",
    "duration": "113분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-d4b87168-7d0b-49bc-b138-457ab7723feb": {
    "status": "listing",
    "duration": "94분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-9b76e5cf-4005-4f0b-ae54-e65f3a6ccb61": {
    "status": "listing",
    "duration": "105분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-c29f81d8-8c51-4fe7-bb0c-13f099ad3e90": {
    "status": "listing",
    "duration": "110분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-2197b4d6-969e-4491-82c8-fde67341404c": {
    "status": "listing",
    "duration": "99분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-197d29a0-7a57-4eca-afa9-da1c050c5abe": {
    "status": "listing",
    "duration": "100분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-0cde80b0-5085-447b-b65e-c81a713a90f0": {
    "status": "listing",
    "duration": "106분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-571d9761-423b-4e7c-820e-a35c1faf1cf3": {
    "status": "listing",
    "duration": "100분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-c2460089-09ad-42ba-87f5-67a7b93d2046": {
    "status": "listing",
    "duration": "111분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-48fd96f1-8e02-4de0-a511-cc3f11fbfefd": {
    "status": "listing",
    "duration": "97분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-610e18a4-d8d8-43b5-8051-672655e715f3": {
    "status": "listing",
    "duration": "102분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-402713d0-281d-45c6-bab0-5afbf99249e3": {
    "status": "listing",
    "duration": "92분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-768c3d1a-2952-401a-8e99-9fd1f42f13bc": {
    "status": "listing",
    "duration": "99분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-b463d937-ca30-40fe-ac95-72e232d06872": {
    "status": "listing",
    "duration": "93분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-e3fe63c9-42ee-4f32-901d-a17d456aba36": {
    "status": "listing",
    "duration": "110분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-f76d0075-f83a-4279-aebc-d2f5c447aefb": {
    "status": "listing",
    "duration": "125분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-80d31abf-2a96-4fc9-9103-421b9b7a4dc9": {
    "status": "listing",
    "duration": "130분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-8fa9442c-055a-4fe1-b190-6098574b46bc": {
    "status": "listing",
    "duration": "24분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-8f2b1ae4-13a8-4378-b853-01d928f45297": {
    "status": "listing",
    "duration": "101분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-850b6e92-07ea-4211-b3c3-cbbf1de045fa": {
    "status": "listing",
    "duration": "118분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-a89be7cf-d4a6-41e8-9e85-2040be26f401": {
    "status": "listing",
    "duration": "96분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81476885": {
    "status": "listing",
    "duration": "93분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/80234520": {
    "status": "listing",
    "duration": "100분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81338302": {
    "status": "listing",
    "duration": "55분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/60032294": {
    "status": "listing",
    "duration": "86분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70045021": {
    "status": "listing",
    "duration": "111분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70019058": {
    "status": "listing",
    "duration": "75분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70216227": {
    "status": "listing",
    "duration": "94분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/60023642": {
    "status": "listing",
    "duration": "125분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/80178603": {
    "status": "listing",
    "duration": "100분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81110501": {
    "status": "listing",
    "duration": "98분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/80232043": {
    "status": "listing",
    "duration": "120분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81351936": {
    "status": "listing",
    "duration": "79분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81029733": {
    "status": "listing",
    "duration": "104분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81029736": {
    "status": "listing",
    "duration": "70분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81007144": {
    "status": "listing",
    "duration": "121분",
    "checkedOn": "2026-12-02"
  },
  "https://www.youtube.com/watch?v=zOXFqZ9rGUo": {
    "status": "listing",
    "duration": "25분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/60027393": {
    "status": "listing",
    "duration": "124분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/80036398": {
    "status": "listing",
    "duration": "103분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70262786": {
    "status": "listing",
    "duration": "91분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70028883": {
    "status": "listing",
    "duration": "119분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70019060": {
    "status": "listing",
    "duration": "93분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/80092922": {
    "status": "listing",
    "duration": "119분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70019062": {
    "status": "listing",
    "duration": "116분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/81316559": {
    "status": "listing",
    "duration": "82분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-12f24f7f-e650-4fa2-93ff-50e339c56b22": {
    "status": "listing",
    "duration": "73분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-c5350c37-0c8f-4094-8e63-72bfef0a0b08": {
    "status": "listing",
    "duration": "74분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-d71e65f7-36f1-4ae1-9e3b-4a794d0c970c": {
    "status": "listing",
    "duration": "64분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-ddf5fd68-acd7-47ae-8632-22aa3b6a4ba8": {
    "status": "listing",
    "duration": "83분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-64104df1-6cac-4d26-9935-97c3fd1e582e": {
    "status": "listing",
    "duration": "79분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-eaef8a30-0efb-4afc-a5e8-744395f76476": {
    "status": "listing",
    "duration": "74분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-9a969820-2c25-4cf9-a461-ed84696cdf19": {
    "status": "listing",
    "duration": "81분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-f63db666-b097-4c61-99c1-b778de2d4ae1": {
    "status": "listing",
    "duration": "143분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-e8fa6ca3-2982-4841-a947-e764a7f406b5": {
    "status": "listing",
    "duration": "75분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-8eed72cc-3c4a-41cf-8e98-44a6b7f8f8d3": {
    "status": "listing",
    "duration": "82분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-fe92916d-0f0e-47ad-ad34-5931e59b42ea": {
    "status": "listing",
    "duration": "109분",
    "checkedOn": "2026-12-02"
  },
  "https://www.netflix.com/watch/70109893": {
    "status": "listing",
    "duration": "98분",
    "checkedOn": "2026-12-02"
  },
  "https://watcha.com/ko-KR/contents/mOk6qjW": {
    "status": "listing",
    "duration": "92분",
    "checkedOn": "2026-12-02"
  },
  "https://watcha.com/ko-KR/contents/mOl44Gg": {
    "status": "listing",
    "duration": "34분",
    "checkedOn": "2026-12-02"
  },
  "https://watcha.com/ko-KR/contents/mOopxlL": {
    "status": "listing",
    "duration": "92분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-55bb8618-baac-449e-9f63-f402f41371a2": {
    "status": "listing",
    "duration": "97분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-1216f88d-738f-4ead-b582-87dabb566373": {
    "status": "listing",
    "duration": "98분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-4aa190d7-6010-410d-b567-b8be3296b521": {
    "status": "listing",
    "duration": "79분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-b31fe006-a4f3-4c4e-a028-0616662083fa": {
    "status": "listing",
    "duration": "59분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-95e7b2ce-5f45-4923-976d-b7e9968a7357": {
    "status": "listing",
    "duration": "112분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-e570fab3-1025-4f24-a6b1-a8eb0b1f1d76": {
    "status": "listing",
    "duration": "84분",
    "checkedOn": "2026-12-02"
  },
  "https://www.disneyplus.com/ko-kr/browse/entity-8f498e51-90de-4f5d-8cb9-5b4dd4de81dc": {
    "status": "listing",
    "duration": "98분",
    "checkedOn": "2026-12-02"
  }
};
