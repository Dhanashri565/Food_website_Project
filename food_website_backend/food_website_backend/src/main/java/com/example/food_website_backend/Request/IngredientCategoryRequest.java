package com.example.food_website_backend.Request;

import lombok.Data;

@Data
public class IngredientCategoryRequest {

    private  String name;
    private  Long restaurantId;
}
