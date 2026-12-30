CREATE TABLE tours (
  id                     BIGSERIAL PRIMARY KEY,
  slug                   VARCHAR(140) NOT NULL UNIQUE,
  title                  VARCHAR(200) NOT NULL,
  destination_valley     VARCHAR(100) NOT NULL,
  route_summary          TEXT NOT NULL,
  duration_days          SMALLINT NOT NULL CHECK (duration_days > 0),
  duration_nights        SMALLINT NOT NULL CHECK (duration_nights >= 0),
  guide_languages        VARCHAR(100) NOT NULL DEFAULT 'English & Urdu',
  start_end_city         VARCHAR(100) NOT NULL DEFAULT 'Islamabad',
  accommodation_tier     VARCHAR(100) NOT NULL DEFAULT 'Deluxe Lodges',
  travel_style           VARCHAR(60)  NOT NULL DEFAULT 'Easy / Family',
  price_per_person_pkr   INTEGER NOT NULL CHECK (price_per_person_pkr > 0),
  deposit_percent        SMALLINT NOT NULL DEFAULT 30,
  rating                 NUMERIC(2,1) NOT NULL DEFAULT 4.9,
  review_count           INTEGER NOT NULL DEFAULT 0,
  overview_text          TEXT NOT NULL,
  hero_image_url         TEXT NOT NULL,
  gallery_images_json    JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights_json        JSONB NOT NULL DEFAULT '[]'::jsonb,
  included_json          JSONB NOT NULL DEFAULT '[]'::jsonb,
  excluded_json          JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active              BOOLEAN NOT NULL DEFAULT TRUE,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tour_itinerary_days (
  id               BIGSERIAL PRIMARY KEY,
  tour_id          BIGINT NOT NULL REFERENCES tours(id) ON DELETE CASCADE,
  day_number       SMALLINT NOT NULL CHECK (day_number > 0),
  day_title        VARCHAR(200) NOT NULL,
  description      TEXT NOT NULL,
  overnight_hotel  VARCHAR(150),
  meals_included   VARCHAR(120)
);

CREATE TABLE tour_departures (
  id              BIGSERIAL PRIMARY KEY,
  tour_id         BIGINT NOT NULL REFERENCES tours(id) ON DELETE CASCADE,
  departure_date  DATE NOT NULL,
  return_date     DATE NOT NULL,
  total_seats     SMALLINT NOT NULL CHECK (total_seats > 0),
  booked_seats    SMALLINT NOT NULL DEFAULT 0 CHECK (booked_seats >= 0),
  vehicle_type    VARCHAR(120) NOT NULL DEFAULT 'Toyota Coaster / Prado 4x4',
  status          VARCHAR(30) NOT NULL DEFAULT 'open'
                  CHECK (status IN ('open', 'filling_fast', 'sold_out', 'dispatched', 'completed', 'cancelled')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (return_date >= departure_date)
);

CREATE INDEX idx_tour_departures_tour_date ON tour_departures (tour_id, departure_date);

CREATE TABLE users (
	id BIGSERIAL PRIMARY KEY,
	full_name VARCHAR(100) NOT NULL,
	email VARCHAR(100) UNIQUE NOT NULL,
	phone_number VARCHAR(100),
	password_hash text,
	auth_provider VARCHAR(20) NOT NULL DEFAULT "local" CHECK (auth_provider IN ("local", "google")),
	city VARCHAR (100),
	created_at TIMESTAMP NOT NULL DEFAULT NOW(),
	updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE tour_bookings (
  id                BIGSERIAL PRIMARY KEY,
  booking_code      VARCHAR(24) NOT NULL UNIQUE, -- e.g. 'TR-2027-4091'
  user_id           BIGINT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  tour_id           BIGINT NOT NULL REFERENCES tours(id) ON DELETE RESTRICT,
  departure_id      BIGINT NOT NULL REFERENCES tour_departures(id) ON DELETE RESTRICT,
  traveler_name     VARCHAR(140) NOT NULL,
  traveler_email    VARCHAR(180) NOT NULL,
  traveler_whatsapp VARCHAR(30),
  travelers_count   SMALLINT NOT NULL CHECK (travelers_count > 0),
  total_amount_pkr  INTEGER NOT NULL CHECK (total_amount_pkr >= 0),
  deposit_paid_pkr  INTEGER NOT NULL DEFAULT 0,
  balance_due_pkr   INTEGER NOT NULL DEFAULT 0,
  booking_status    VARCHAR(30) NOT NULL DEFAULT 'pending_deposit'
                    CHECK (booking_status IN ('pending_deposit', 'confirmed', 'dispatched', 'completed', 'cancelled')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tour_bookings_user ON tour_bookings (user_id, booking_status);
CREATE INDEX idx_tour_bookings_code ON tour_bookings (booking_code);


CREATE TABLE custom_tour_requests (
  id                   BIGSERIAL PRIMARY KEY,
  request_code         VARCHAR(24) NOT NULL UNIQUE, -- e.g. 'REQ-1042'
  user_id              BIGINT REFERENCES users(id) ON DELETE SET NULL,
  customer_name        VARCHAR(140) NOT NULL,
  customer_email       VARCHAR(180) NOT NULL,
  customer_whatsapp    VARCHAR(30)  NOT NULL,
  destinations_csv     TEXT NOT NULL,               -- e.g. 'Hunza, Skardu'
  travelers_count      SMALLINT NOT NULL CHECK (travelers_count > 0),
  start_date           DATE NOT NULL,
  end_date             DATE NOT NULL,
  hotel_tier           VARCHAR(60) NOT NULL,        -- Standard / Deluxe / Boutique
  transport_preference VARCHAR(100),
  special_notes        TEXT,
  quote_per_person_pkr INTEGER,
  total_quote_pkr      INTEGER,
  status               VARCHAR(30) NOT NULL DEFAULT 'pending_quote'
                       CHECK (status IN ('pending_quote', 'quote_sent', 'confirmed', 'archived')),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_custom_requests_status ON custom_tour_requests (status, created_at DESC);

CREATE TABLE custom_request_itinerary_blocks (
  id              BIGSERIAL PRIMARY KEY,
  request_id      BIGINT NOT NULL REFERENCES custom_tour_requests(id) ON DELETE CASCADE,
  day_from        SMALLINT NOT NULL CHECK (day_from > 0),
  day_to          SMALLINT NOT NULL CHECK (day_to >= day_from),
  location_name   VARCHAR(140) NOT NULL,
  plan_notes      TEXT NOT NULL,
  transport_note  VARCHAR(140),
  created_by_role VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (created_by_role IN ('customer', 'admin'))
);

CREATE TABLE customer_queries (
  id              BIGSERIAL PRIMARY KEY,
  query_code      VARCHAR(24) NOT NULL UNIQUE, -- e.g. 'QRY-408'
  user_id         BIGINT REFERENCES users(id) ON DELETE SET NULL,
  sender_name     VARCHAR(140) NOT NULL,
  sender_email    VARCHAR(180) NOT NULL,
  sender_whatsapp VARCHAR(30),
  issue_category  VARCHAR(60)  NOT NULL,       -- Tour Availability / Custom Quote / Booking Change / Payment
  booking_id_ref  VARCHAR(24),
  subject         VARCHAR(200) NOT NULL,
  message_body    TEXT NOT NULL,
  admin_reply     TEXT,
  status          VARCHAR(20)  NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'replied', 'resolved')),
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  replied_at      TIMESTAMPTZ
);

CREATE INDEX idx_customer_queries_status ON customer_queries (status, created_at DESC);

ALTER TABLE customer_queries ALTER COLUMN sender_email DROP NOT NULL;

ALTER TABLE customer_queries
    ADD CONSTRAINT chk_query_contact
    CHECK (sender_email IS NOT NULL OR sender_whatsapp IS NOT NULL);

ALTER TABLE users ADD COLUMN role VARCHAR(56) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user'));

ALTER TABLE customer_queries ADD COLUMN ops_note TEXT;

ALTER TABLE custom_tour_requests ADD COLUMN quote_inclusions TEXT;
ALTER TABLE custom_request_itinerary_blocks ADD COLUMN hotel TEXT;
ALTER TABLE custom_request_itinerary_blocks ADD COLUMN meals TEXT;