package com.example.food_website_backend.Request;


import com.example.food_website_backend.Modal.Category;
import com.example.food_website_backend.Modal.IngredientsItem;
import lombok.Data;

import java.util.List;

@Data
public class CreateFoodRequest {

    private String name;
    private  String description;
    private Long price;

    private Category category;
    private List<String> images;

    private Long restaurantId;
    private  boolean vegeterian;
    private  boolean seasional;
    private List<IngredientsItem> ingredients;

}
