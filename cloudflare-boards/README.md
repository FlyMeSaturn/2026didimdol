# 디딤돌반 분반 게시판

개인 Cloudflare 계정의 Workers & Pages에서 **didimdol-boards**를 관리합니다. 이 저장소는 소스 보관용입니다. GitHub Pages 배포와 Worker 배포는 별개입니다.

- [이미지 갤러리 1반](https://didimdol-boards.astellar.workers.dev/image/?room=1)
- [영상 상영관 1반](https://didimdol-boards.astellar.workers.dev/video/?room=1)
- [웹앱 모음집 1반](https://didimdol-boards.astellar.workers.dev/webapp/?room=1)

주소 끝의 숫자는 1~15입니다. 분반 선택과 프롬프트 화면은 GitHub Pages에 있습니다. 영상과 공개 웹앱은 링크로 저장되므로 원본 제공처에서 주소를 유지해야 합니다.

## 저장과 복구

- `BOARDS` 바인딩의 SQLite Durable Object 세 개가 각각 이미지, 영상, 웹앱 데이터를 저장합니다. 각 객체의 이름은 `image`, `video`, `webapp`입니다. 게시글은 `posts`, 반응은 `post_reactions`, 이미지와 비공개 웹앱의 대표 그림은 `files`에 있습니다.
- `src/initial.js`에는 최초 생성 시 필요한 구조와 기존에 공개된 예시 15건만 있습니다. 운영 중인 게시글은 GitHub에 백업되지 않습니다. 삭제한 예시는 재배포할 때 다시 생기지 않습니다.
- 기존 예시는 관리자 비밀번호로 관리하세요. 새 글은 올린 브라우저에서 관리할 수 있습니다. 비밀번호는 Worker 설정의 Variables and Secrets에서 **GALLERY_ADMIN_PIN**을 Secret으로 관리합니다. 숫자 4자리입니다. 저장소에 비밀번호나 인증 파일, 원본 백업을 올리지 마세요.
- 재배포 시 Cloudflare 계정, Worker 이름, Durable Object 클래스와 바인딩, 객체 이름을 유지하세요. Worker와 객체를 삭제하거나 다른 이름으로 새로 생성하면 기존 데이터에 연결되지 않습니다. 이전 전 원본 백업은 운영자가 비공개로 보관합니다.

## 수정 후 배포

Node.js 24 환경에서 이 폴더로 이동한 뒤 다음을 실행합니다.

```sh
npm ci
npx wrangler login
npx wrangler whoami
npx wrangler deploy --dry-run
npx wrangler deploy
```

배포 전에 개인 계정이 맞는지 확인하세요. 기존 비밀번호를 변경하려면 `npx wrangler secret put GALLERY_ADMIN_PIN`을 실행한 뒤 입력창에서 새 값을 넣습니다. [상태 확인](https://didimdol-boards.astellar.workers.dev/health)에서 `adminConfigured`가 true인지 확인하고 각 게시판을 열어 보세요.

## 로컬 테스트

`.dev.vars.example`을 `.dev.vars`로 복사한 다음 테스트 전용 숫자 4자리를 넣고 `npm run dev -- --port 8791`을 실행합니다. 다른 터미널에서 같은 폴더로 이동하고 TEST_PIN 환경 변수에 동일한 테스트 값을 설정한 다음 `npm test`를 실행합니다. 초기 예시만 있는 로컬 데이터베이스에서 검사하세요. 테스트 코드는 외부 주소로 실행되지 않습니다.
