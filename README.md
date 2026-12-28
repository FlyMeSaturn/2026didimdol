# 2027 동계 AI 디딤돌반 — 프롬프트 실습 사이트

교원 연수용 독립 프롬프트 페이지 3종의 정적 웹 소스입니다.

| 실습 | 소스 폴더 | 공개 사이트 |
|---|---|---|
| 이미지 생성 | `image-prompts/` | [열기](https://didimdol-image-prompts.workspace-594107.chatgpt.site) |
| 영상 제작 | `video-prompts/` | [열기](https://didimdol-video-prompts.workspace-594107.chatgpt.site) |
| 웹앱 제작 | `webapp-prompts/` | [열기](https://didimdol-webapp-prompts.workspace-594107.chatgpt.site) |

각 폴더는 독립적인 정적 사이트입니다. 폴더 자체를 웹 서버의 루트로 설정하여 배포하세요. 별도 데이터베이스, 분반, 게시글 업로드 또는 관리자 인증 기능은 없습니다.

로컬 실행 예시: `python -m http.server 8000 --directory video-prompts` 후 `http://localhost:8000`에 접속합니다. 다른 사이트도 폴더명만 변경하면 됩니다.

프롬프트 복사 기능은 HTTPS 또는 localhost 환경에서 사용하는 것을 권장합니다.

이 저장소에는 갤러리 게시글, 사용자 정보 및 서버 비밀값이 포함되지 않습니다.
