package com.example.food_website_backend.Controller;


import com.example.food_website_backend.Modal.Food;
import com.example.food_website_backend.Modal.Restaurant;
import com.example.food_website_backend.Modal.User;
import com.example.food_website_backend.Request.CreateFoodRequest;
import com.example.food_website_backend.Service.FoodService;
import com.example.food_website_backend.Service.RestaurantService;
import com.example.food_website_backend.Service.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.file.LinkOption;
import java.util.List;

@RestController
@RequestMapping("/api/food")
@SecurityRequirement(name = "bearerAuth")
public class FoodController {

    @Autowired
    private FoodService foodService;

    @Autowired
    private UserService userService;

    @Autowired
    private RestaurantService restaurantService;

    @GetMapping("/search")
    public ResponseEntity<List<Food>> searchFood(@RequestParam String name,
                                                @RequestHeader("Authorization")
                                           String jwt)throws  Exception{
        User user = userService.findUserByJwtToken(jwt);
         List<Food> food = foodService.searchFood(name);
        return  new ResponseEntity<>(food, HttpStatus.CREATED);
    }


    @GetMapping("/restarant/{restaurantId}")
    public ResponseEntity<List<Food>> getRestaurantFood(@RequestParam boolean vegetarian,
                                                 @RequestParam boolean seasonal,
                                                 @RequestParam boolean nonveg,
                                                 @RequestParam(required = false) String food_category,
                                                 @PathVariable Long restaurantId,
                                                 @RequestHeader("Authorization")
                                                 String jwt)throws  Exception{
        User user = userService.findUserByJwtToken(jwt);
        List<Food> food = foodService.getRestaurantsFood(restaurantId,
                vegetarian,nonveg,seasonal,food_category);
        return  new ResponseEntity<>(food, HttpStatus.OK);
    }
}
