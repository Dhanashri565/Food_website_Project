package com.example.food_website_backend.Controller;

import com.example.food_website_backend.Modal.Food;
import com.example.food_website_backend.Modal.Restaurant;
import com.example.food_website_backend.Modal.User;
import com.example.food_website_backend.Request.CreateFoodRequest;
import com.example.food_website_backend.Response.MessageResponse;
import com.example.food_website_backend.Service.FoodService;
import com.example.food_website_backend.Service.RestaurantService;
import com.example.food_website_backend.Service.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/food")
@SecurityRequirement(name = "bearerAuth")
public class AdminFoodController {

    @Autowired
    private FoodService foodService;

    @Autowired
    private UserService userService;

    @Autowired
    private RestaurantService restaurantService;

    @PostMapping
    public ResponseEntity<Food> createFood(@RequestBody CreateFoodRequest req,
                                           @RequestHeader("Authorization")
                                           String jwt)throws  Exception{
        User user = userService.findUserByJwtToken(jwt);
        Restaurant restaurant = restaurantService.findRestaurantById(req.getRestaurantId());
        Food food = foodService.createFood(req,req.getCategory(),restaurant);
        return  new ResponseEntity<>(food, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteFood(@PathVariable Long id,
                                                      @RequestHeader("Authorization")
                                           String jwt)throws  Exception{
        User user = userService.findUserByJwtToken(jwt);
       foodService.deleteFood(id);

       MessageResponse res = new MessageResponse();
       res.setMessage("food deleted successfully");
        return  new ResponseEntity<>(res, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Food> updateFoodAvailiblityStatus(@PathVariable Long id,
                                                      @RequestHeader("Authorization")
                                                      String jwt)throws  Exception{
        User user = userService.findUserByJwtToken(jwt);
        Food food = foodService.updateAvailiblityStatus(id);


        return  new ResponseEntity<>(food, HttpStatus.CREATED);
    }
}
