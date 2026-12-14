CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  score INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS cases (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  suspect_id INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS suspects (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS clues (
  id INTEGER PRIMARY KEY,
  case_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  detail TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS accusations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  case_id INTEGER NOT NULL,
  suspect_id INTEGER NOT NULL,
  reasoning TEXT NOT NULL,
  is_correct INTEGER NOT NULL,
  score INTEGER NOT NULL,
  UNIQUE(user_id, case_id)
);

CREATE TABLE IF NOT EXISTS player_progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  case_id INTEGER NOT NULL,
  progress INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  score INTEGER DEFAULT 0,
  is_solved INTEGER DEFAULT 0,
  UNIQUE(user_id, case_id)
);

INSERT OR IGNORE INTO cases (id, title, description, difficulty, suspect_id) VALUES
  (1, 'The Vale Family Secret', 'Three siblings become suspects after their father is found murdered.', 'Easy', 23),
  (2, 'The Midnight Ledger', 'A curator vanishes during a sold-out museum exhibition.', 'Medium', 6),
  (3, 'Harbor Number 8', 'A coded manifest appears beside a silent cargo ship.', 'Hard', 9);

INSERT OR IGNORE INTO suspects (id, case_id, name, role) VALUES
  (1, 1, 'Sophie Vale', 'Youngest sister'),
  (2, 1, 'Markus Vale', 'Oldest brother'),
  (3, 1, 'Karen Vale', 'Middle sister'),
  (4, 2, 'Eleanor Voss', 'Museum Curator'),
  (5, 2, 'Marcus Hale', 'Security Chief'),
  (6, 2, 'Iris Chen', 'Art Restorer'),
  (7, 2, 'Theo March', 'Night Archivist'),
  (8, 3, 'Nora Pike', 'Dock Supervisor'),
  (9, 3, 'Calder Finch', 'Radio Operator'),
  (10, 3, 'Ruth Mercado', 'Ship Mechanic'),
  (11, 3, 'Silas Reed', 'Customs Inspector'),
  (12, 3, 'Mae Doran', 'Night Courier'),
  (13, 3, 'Gideon Shaw', 'Deckhand');

INSERT OR IGNORE INTO clues (id, case_id, title, detail) VALUES
  (1, 1, 'Sophie’s bracelet', 'The bracelet is near the body, but the clasp is dust-free. It was planted after the struggle.'),
  (2, 1, 'Torn will envelope', 'The original will was removed by someone with a copy of Robert’s study key.'),
  (3, 1, 'Matching mud', 'Two mud trails lead from the study window to the parlor. One belongs to Markus; the other to Karen.'),
  (4, 2, 'Copper-tinted glass', 'A display-case shard carries the copper varnish used in the restoration studio.'),
  (5, 2, 'Archive access log', 'A temporary restoration badge opened the archive at 11:42 PM.'),
  (6, 2, 'Fresh varnish trail', 'Wet copper varnish marks the service stairwell from the archive to the studio.'),
  (7, 3, 'Salt-stained manifest', 'Fresh ink is mixed with saltwater from the signal-room side of the pier.'),
  (8, 3, 'Radio key imprint', 'The coded marks match the old telegraph key assigned to the radio operator.'),
  (9, 3, 'Foghorn switch record', 'The horn was silenced manually from inside the signal room at 12:10.'),
  (10, 3, 'Dry oilskin coat', 'The radio operator claimed to be outside in the fog, but his coat is completely dry.');
