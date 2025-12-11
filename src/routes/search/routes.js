import express from "express";
import { getTopRestaurantsByDish } from "./helper.js";

export const SearchRoutes = {
  /**
   * Handler for GET /search/dishes
   */
  async get(req, res) {
    try {
      const { name, minPrice, maxPrice } = req.query;

      // Validate required params
      if (!name || name.trim() === "") {
        return res.status(400).json({
          status: false,
          message: "Query param 'name' is required",
          data: null,
        });
      }
      if (!minPrice || !maxPrice) {
        return res.status(400).json({
          status: false,
          message: "minPrice and maxPrice are required",
          data: null,
        });
      }

      const min = Number(minPrice);
      const max = Number(maxPrice);

      if (Number.isNaN(min) || Number.isNaN(max) || min < 0 || max < 0) {
        return res.status(400).json({
          status: false,
          message: "Invalid price values",
          data: null,
        });
      }
      if (min > max) {
        return res.status(400).json({
          status: false,
          message: "minPrice cannot be greater than maxPrice",
          data: null,
        });
      }

      // call helper
      const results = await getTopRestaurantsByDish(name.trim(), min, max);

      return res.json({
        status: true,
        message: "Success",
        data: {
          restaurants: results.map((r) => ({
            restaurantId: r.restaurantId,
            restaurantName: r.restaurantName,
            city: r.city,
            dishName: r.dishName,
            dishPrice: Number(r.dishPrice),
            orderCount: Number(r.orderCount),
          })),
        },
      });
    } catch (err) {
      console.error("SearchRoutes.get error:", err);
      return res.status(500).json({
        status: false,
        message: "Internal server error",
        data: null,
      });
    }
  },
};
