import { pool } from '../config/pool';

export interface NearHotel {
  id: number;
  name: string;
  city: string;
  province: string;
  fromPriceCents: number;
  images: { url: string; alt: string }[];
  distanceKm: number;
}

const NEAR_LIMIT = 12;

// Published hotels, closest first. The visitor's position is only used for this one query and is never stored.
export async function listNearHotels(latitude: number, longitude: number): Promise<NearHotel[]> {
  const result = await pool.query<NearHotel>(
    `SELECT id, name, city, province, "fromPriceCents", images, ROUND(distance::numeric, 1)::float8 AS "distanceKm"
     FROM (
       SELECT h.id, h.name, h.city, h.province,
              COALESCE((SELECT MIN(rt.base_price_cents) FROM room_types rt WHERE rt.hotel_id = h.id), 0)::int AS "fromPriceCents",
              COALESCE((SELECT json_agg(json_build_object('url', i.url, 'alt', COALESCE(i.alt_text, '')) ORDER BY i.position)
                        FROM hotel_images i WHERE i.hotel_id = h.id), '[]'::json) AS images,
              -- Haversine: straight-line distance in kilometres between two points on the earth
              6371 * 2 * asin(sqrt(
                power(sin(radians(h.latitude::float8 - $1) / 2), 2) +
                cos(radians($1)) * cos(radians(h.latitude::float8)) *
                power(sin(radians(h.longitude::float8 - $2) / 2), 2)
              )) AS distance
       FROM hotels h
       WHERE h.status = 'published'
     ) nearby
     ORDER BY distance
     LIMIT ${NEAR_LIMIT}`,
    [latitude, longitude],
  );
  return result.rows;
}