package com.example.food_website_backend.Request;


import lombok.Data;

@Data
public class IngredientRequest {

    private  String name;
    private  Long categoryId;
    private  Long restaurantId;
}
