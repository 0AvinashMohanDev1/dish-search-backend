import pool from "../../db/connection.js";

export async function getTopRestaurantsByDish(name, minPrice, maxPrice) {
  const conn = pool;
  // use LOWER to do case-insensitive matching
  const pattern = `%${name.toLowerCase()}%`;

  // Query: join restaurants and menu_items, left join orders to count
  const sql = `
    SELECT
      r.id AS restaurantId,
      r.name AS restaurantName,
      r.city AS city,
      mi.name AS dishName,
      mi.price AS dishPrice,
      COUNT(o.id) AS orderCount
    FROM menu_items mi
    JOIN restaurants r ON mi.restaurant_id = r.id
    LEFT JOIN orders o ON o.menu_item_id = mi.id
    WHERE LOWER(mi.name) LIKE ? 
      AND mi.price BETWEEN ? AND ?
    GROUP BY r.id, mi.id
    HAVING COUNT(o.id) > 0
    ORDER BY orderCount DESC
    LIMIT 10;
  `;

  const params = [pattern, minPrice, maxPrice];

  const [rows] = await conn.query(sql, params);
  // rows will be an array of objects matching the expected response shape fields
  return rows;
}
