# 송나예 | MC · Announcer · Speaker — Portfolio

아나운서·MC 송나예의 정적 포트폴리오 사이트입니다. 빌드 과정이 없고, 파일을 그대로 올리면 동작합니다.

## 페이지

| 경로 | 설명 | 공개 주소 |
| --- | --- | --- |
| `/` | 연락처(전화번호) 포함 버전 | https://ssnantz5aa.github.io/songnaye/ |
| `/open/` | 전화번호 제외 공개용 버전 | https://ssnantz5aa.github.io/songnaye/open/ |

두 버전은 `index.html`만 다르고 `assets/`(CSS·JS·로고·사진·영상 썸네일)는 동일합니다.
각 폴더 안에서 루트 기준 상대경로(`assets/...`)를 쓰므로 하위 경로 배포에서도 그대로 동작합니다.

## 구조

```
/
├── index.html            # 번호 포함 버전 (MAIN / ABOUT / MC PORTFOLIO / LECTURE / VIDEO / CONTACT)
├── assets/               # css, js, logo, photos, video 썸네일
├── open/
│   ├── index.html        # 번호 제외 버전
│   └── assets/
└── .nojekyll
```

## 외부 의존성

- Google Fonts: Cormorant Garamond, Noto Serif KR, DM Sans
- Pretendard: jsDelivr CDN
- YouTube 임베드: https://youtu.be/fhI9BafdYHw (`youtube-nocookie.com` 모달 재생)

## 수정 시

- 경력 목록: `index.html`의 `.cat__list`
- 사진 교체: `assets/photos/` 같은 파일명으로 덮어쓰기 (폭 1700px 이하)
- 연락처·SNS: `index.html`에서 `010-9597-5400`, `@ooo._.ssna`, `open.kakao.com/o/s91MwUNi` 검색
- 대표 영상: `assets/js/main.js`의 `VIDEO_ID`와 `assets/video/yt-thumb.jpg`
