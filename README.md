# 2027 동계 AI 디딤돌반 — 교원 연수 실습 사이트

[전체 실습 사이트](https://flymesaturn.github.io/2026didimdol/)

| 실습 | 메인 화면 (분반 선택) | 프롬프트 전용 |
|---|---|---|
| 이미지 | [이미지 갤러리](https://flymesaturn.github.io/2026didimdol/image-gallery/) | [이미지 생성 프롬프트](https://flymesaturn.github.io/2026didimdol/image-prompts/) |
| 영상 | [영상 상영관](https://flymesaturn.github.io/2026didimdol/video-gallery/) | [영상 제작 프롬프트](https://flymesaturn.github.io/2026didimdol/video-prompts/) |
| 웹앱 | [웹앱 모음집](https://flymesaturn.github.io/2026didimdol/webapp-gallery/) | [웹앱 제작 프롬프트](https://flymesaturn.github.io/2026didimdol/webapp-prompts/) |

메인 화면과 프롬프트는 GitHub Pages에서 제공합니다. 분반 버튼을 누르면 개인 Cloudflare 계정의 [분반 게시판](https://didimdol-boards.astellar.workers.dev/)으로 이동합니다. 세 사이트 모두 1반부터 15반까지 운영하며 분반에서 돌아가면 해당 실습의 메인 화면이 열립니다.

## 게시판 운영

[서버 소스와 운영 안내](cloudflare-boards/README.md)를 확인하세요. 게시글, 이미지, 반응은 Cloudflare에 저장됩니다. 관리자 비밀번호는 Cloudflare의 비밀값으로 관리합니다. GitHub에서 화면을 수정해도 게시판 데이터는 바뀌지 않습니다. 분반 주소나 도메인이 변경되면 세 갤러리의 링크도 함께 수정하세요.

GitHub Pages를 로컬에서 확인하려면 저장소 루트에서 `python -m http.server 8000`을 실행하고 `http://localhost:8000/`을 여세요. 이때도 메인 화면의 분반 버튼은 운영 서버를 가리킵니다.
