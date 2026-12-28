// Only the published demonstration posts. No original browser credentials.
export const schemas = {
  "image": [
    "CREATE TABLE posts (\n  id TEXT PRIMARY KEY,\n  room INTEGER NOT NULL CHECK (room BETWEEN 1 AND 15),\n  image_key TEXT NOT NULL,\n  title TEXT NOT NULL,\n  author TEXT NOT NULL,\n  created_at INTEGER NOT NULL\n, model TEXT NOT NULL DEFAULT '', emoji TEXT NOT NULL DEFAULT '', owner_hash TEXT, deleted_at INTEGER, sort_position INTEGER)",
    "CREATE INDEX posts_room_created ON posts (room, created_at DESC, id DESC)",
    "CREATE TABLE post_reactions (\n  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,\n  emoji TEXT NOT NULL,\n  visitor_id TEXT NOT NULL,\n  PRIMARY KEY (post_id, emoji, visitor_id)\n) WITHOUT ROWID",
    "CREATE TABLE gallery_admin_attempts (\n  id INTEGER PRIMARY KEY CHECK (id = 1),\n  window INTEGER NOT NULL,\n  attempts INTEGER NOT NULL\n)",
    "CREATE INDEX posts_room_manual_order\n  ON posts(room, (sort_position IS NOT NULL), sort_position, created_at DESC, id DESC)\n  WHERE deleted_at IS NULL"
  ],
  "video": [
    "CREATE TABLE posts (\n  id TEXT PRIMARY KEY,\n  room INTEGER NOT NULL CHECK (room BETWEEN 1 AND 15),\n  title TEXT NOT NULL,\n  author TEXT NOT NULL,\n  model TEXT NOT NULL,\n  duration_ms INTEGER NOT NULL,\n  bytes INTEGER NOT NULL,\n  video_key TEXT NOT NULL,\n  owner_hash TEXT NOT NULL,\n  poster INTEGER NOT NULL DEFAULT 0,\n  created_at INTEGER NOT NULL,\n  deleted_at INTEGER\n, sort_position INTEGER, video_url TEXT)",
    "CREATE INDEX posts_room_created ON posts(room, created_at DESC, id DESC) WHERE deleted_at IS NULL",
    "CREATE TABLE post_reactions (\n  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,\n  emoji TEXT NOT NULL,\n  visitor_id TEXT NOT NULL,\n  PRIMARY KEY (post_id, emoji, visitor_id)\n) WITHOUT ROWID",
    "CREATE INDEX posts_room_manual_order\n  ON posts(room, (sort_position IS NOT NULL), sort_position, created_at DESC, id DESC)\n  WHERE deleted_at IS NULL",
    "CREATE TABLE gallery_admin_attempts (\n  id INTEGER PRIMARY KEY CHECK (id = 1),\n  window INTEGER NOT NULL,\n  attempts INTEGER NOT NULL\n)"
  ],
  "webapp": [
    "CREATE TABLE posts (\n  id TEXT PRIMARY KEY,\n  room INTEGER NOT NULL CHECK(room BETWEEN 1 AND 15),\n  title TEXT NOT NULL,\n  description TEXT NOT NULL DEFAULT '',\n  nickname TEXT,\n  url TEXT,\n  private_preview INTEGER NOT NULL CHECK(private_preview IN (0,1)),\n  owner_hash TEXT NOT NULL,\n  created_at INTEGER NOT NULL, sort_position INTEGER,\n  CHECK ((private_preview=1 AND url IS NULL AND nickname IS NULL) OR (private_preview=0 AND url IS NOT NULL AND nickname IS NOT NULL))\n)",
    "CREATE INDEX posts_room_order ON posts(room,created_at DESC,id DESC)",
    "CREATE TABLE post_reactions (\n  post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,\n  emoji TEXT NOT NULL,\n  visitor_id TEXT NOT NULL,\n  PRIMARY KEY (post_id, emoji, visitor_id)\n) WITHOUT ROWID",
    "CREATE INDEX posts_room_manual_order ON posts(room, (sort_position IS NOT NULL), sort_position, created_at DESC, id DESC)",
    "CREATE TABLE gallery_admin_attempts (\n  id INTEGER PRIMARY KEY CHECK (id = 1),\n  window INTEGER NOT NULL,\n  attempts INTEGER NOT NULL\n)"
  ]
};
export const exampleSQL = "INSERT INTO posts (id,room,title,description,nickname,url,private_preview,created_at,sort_position, owner_hash) VALUES (?,?,?,?,?,?,?,?,?,'legacy')";
export const examples = [
  [
    "c200093f-81d4-41e6-9ae9-72eecab54257",
    1,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "89b4b546-0fd7-4d3a-9bb4-2f5765f263ee",
    2,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "05b228f1-d1c6-4ac5-aa86-4fe1094f443c",
    3,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "e78d2858-7508-447e-8a10-89403df51345",
    4,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "dba216d3-1511-4c5d-95ce-ea50c5854484",
    5,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "abc8e568-820f-421c-be5f-a335a55615ec",
    6,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "ba7ef4f1-85c7-452b-aa19-f47b5ff73f6d",
    7,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "766652c6-1ce6-4c01-a6b2-f81fa8917d2a",
    8,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "059991b8-a4df-4927-8d48-5c78979fee6e",
    9,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "02a912c6-9e9b-4ee5-8f87-6267f858d67a",
    10,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "94708b59-1141-4131-bc36-23500514e4f6",
    11,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "35e4c275-c0c1-470e-9e28-698ef2e59fca",
    12,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "f400446d-d94b-4269-a831-b7e5fe7dc28c",
    13,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "c7cc3dba-ab5b-4799-9b52-63ebbdc8b713",
    14,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ],
  [
    "610d4b50-fa09-4857-876e-764b1ad68019",
    15,
    "과학실 예약 앱",
    "우리 학교 과학실인 화학생물실, 물리지구실을, 5명의 과학 교사들이 예약하고 예약 현황을 공유할 수 있는 앱.",
    "예시",
    "https://lab-schedule.baze.cloud/",
    0,
    1797478309720,
    null
  ]
];
