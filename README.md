# 2027 동계 AI 디딤돌반 — 교원 연수 실습 사이트

[전체 실습 사이트](https://flymesaturn.github.io/2026didimdol/)

| 실습 | 메인 화면 (분반 선택) | 프롬프트 전용 |
|---|---|---|
| 이미지 | [이미지 갤러리](https://flymesaturn.github.io/2026didimdol/image-gallery/) | [이미지 생성 프롬프트](https://flymesaturn.github.io/2026didimdol/image-prompts/) |
| 영상 | [영상 상영관](https://flymesaturn.github.io/2026didimdol/video-gallery/) | [영상 제작 프롬프트](https://flymesaturn.github.io/2026didimdol/video-prompts/) |
| 웹앱 | [웹앱 모음집](https://flymesaturn.github.io/2026didimdol/webapp-gallery/) | [웹앱 제작 프롬프트](https://flymesaturn.github.io/2026didimdol/webapp-prompts/) |

6개 화면은 GitHub Pages에서 정적으로 제공됩니다. 메인 화면의 프롬프트 버튼은 각 GitHub Pages 프롬프트에 연결됩니다. 반을 선택하면 기존 ChatGPT Site의 해당 분반 게시판으로 이동합니다. 게시글·업로드·이모지·삭제 등 데이터가 필요한 기능은 기존 서버에서 그대로 동작합니다. 원본 게시판에서 분반 선택으로 돌아갈 경우 기존 ChatGPT Site 메인 화면으로 이동합니다.

프롬프트 전용 사이트는 서버나 데이터베이스가 필요하지 않습니다. GitHub Pages 자체는 정적 호스팅 서비스이므로 갤러리의 저장·업로드 백엔드는 이 저장소에 포함되어 있지 않습니다. 기존 데이터나 서버 비밀값은 포함되지 않습니다.

로컬 실행: 저장소 루트에서 `python -m http.server 8000` 실행 후 `http://localhost:8000/` 접속. HTTPS 또는 localhost에서 프롬프트 복사를 권장합니다.
