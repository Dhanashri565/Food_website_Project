package com.example.food_website_backend.Service;

import com.example.food_website_backend.DTO.RestaurantDTO;
import com.example.food_website_backend.Modal.Restaurant;
import com.example.food_website_backend.Modal.User;
import com.example.food_website_backend.Request.CreateRestaurantRequest;

import java.util.List;

public interface RestaurantService {

    public Restaurant createRestaurant(CreateRestaurantRequest req , User user);

    public  Restaurant updateRestaurant(Long restaurantId,CreateRestaurantRequest updatedRestaurant)
        throws  Exception;

    public  void deleteRetaurant(Long restaurantId) throws  Exception;

    public List<Restaurant> getAllRestaurant();

    public List<Restaurant> searchRestaurant(String keyword);

    public  Restaurant findRestaurantById(Long id)throws  Exception;

    public  Restaurant getRestaurantByUserId(Long userId) throws  Exception;

    public RestaurantDTO addToFavorites(Long resataurantId,User user) throws  Exception;

    public  Restaurant  updateRestaurantStatus (Long id) throws Exception;





}
