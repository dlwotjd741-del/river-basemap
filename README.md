# 하천 위성빽판

카카오맵 스카이뷰 위에 하천선·하천명·조사 지점·흐름방향을 얹어 보고서용 위성 배경도(빽판)를 만드는 웹앱.

- 위성영상: 카카오맵 (스카이뷰 / 지명·도로 / 지적편집도)
- 하천 데이터: OpenStreetMap (Overpass API)
- 출력: PNG 저장 또는 캡처 모드

## 배포 (GitHub Pages)

1. 이 폴더의 파일(`index.html`, `README.md`, `.nojekyll`)을 새 저장소 `river-basemap`에 올린다.
2. 저장소 Settings › Pages › Branch를 `main` / `(root)`로 두고 Save.
3. 1~2분 뒤 `https://<아이디>.github.io/river-basemap/` 로 접속.

## 카카오 키

- [카카오 개발자 콘솔](https://developers.kakao.com) › 내 애플리케이션 › 앱 키 › **JavaScript 키**
- 앱 설정 › 플랫폼 › Web › 사이트 도메인에 `https://<아이디>.github.io` 가 등록돼 있어야 함
  (해일고 지도와 같은 계정 도메인이면 이미 등록돼 있음)
- 키는 `index.html` 의 `FIXED_KEY` 에 들어 있음 (해일고 지도·낚시각?과 같은 키)

## 사용법

1. 장소 검색 또는 지도 이동 → 점선 틀이 출력 영역
2. **현재 화면의 하천 불러오기** (레벨 7 이하)
3. 밝기·어둡게로 영상 톤 조절, 하천 색·굵기·하천명 조절
4. 글자 / 지점 / 흐름방향 추가 (글자·지점은 드래그로 이동)
5. **PNG로 저장** — 안 되면 **캡처 모드**에서 Win+Shift+S
