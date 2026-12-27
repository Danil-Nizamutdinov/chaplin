BEGIN;

CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE "Booking"
    ADD COLUMN "contactName" TEXT,
    ADD COLUMN "phone" TEXT,
    ADD COLUMN "email" TEXT,
    ADD COLUMN "comment" TEXT,
    ADD CONSTRAINT "Booking_master_no_overlap" EXCLUDE USING gist (
        "masterId" WITH =, tstzrange("startsAt", "endsAt", '[)') WITH &&
    ),
    ADD CONSTRAINT "Booking_client_no_overlap" EXCLUDE USING gist (
        "clientId" WITH =, tstzrange("startsAt", "endsAt", '[)') WITH &&
    );

COMMIT;
