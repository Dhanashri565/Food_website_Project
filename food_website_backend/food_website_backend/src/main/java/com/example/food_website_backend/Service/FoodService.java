package com.example.food_website_backend.Service;

import com.example.food_website_backend.Modal.Category;
import com.example.food_website_backend.Modal.Food;
import com.example.food_website_backend.Modal.Restaurant;
import com.example.food_website_backend.Request.CreateFoodRequest;

import java.util.List;

public interface FoodService {

    public Food createFood(CreateFoodRequest req, Category category , Restaurant restaurant);

    void deleteFood(Long foodId) throws  Exception;

    public List<Food> getRestaurantsFood(Long restaurantId,
                                         boolean isVegetarian,
                                         boolean isNonveg,
                                         boolean isSeasonal,
                                         String foodCategory);

    public  List<Food> searchFood(String keyword);
    public  Food findFoodById(Long foodId)throws  Exception;
    public  Food updateAvailiblityStatus(Long foodId)throws Exception;




}
