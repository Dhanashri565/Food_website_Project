package com.example.food_website_backend.Controller;


import com.example.food_website_backend.Modal.Category;
import com.example.food_website_backend.Modal.User;
import com.example.food_website_backend.Service.CategoryService;
import com.example.food_website_backend.Service.UserService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@SecurityRequirement(name = "bearerAuth")
@RestController
@RequestMapping("/api/admin/category")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;


    @Autowired
    private UserService userService;

    @PostMapping("/admin/category")
    public ResponseEntity<Category>createCategory (@RequestBody Category category,
                                                   @RequestHeader ("Authorization")
                                                   String Jwt) throws Exception {
        User user = userService.findUserByJwtToken(Jwt);
        Category createdCategory = categoryService.createCategory(
                category.getName(),user.getId()
        );
        return  new ResponseEntity<>(createdCategory, HttpStatus.CREATED);
    }

    @GetMapping("/category/restaurant")
    public ResponseEntity<List<Category>> getRestaurantCategory (
                                                   @RequestHeader ("Authorization")
                                                   String Jwt) throws Exception {
        User user = userService.findUserByJwtToken(Jwt);
        List<Category> categories= categoryService.findCategoryByRestaurantId(user.getId());
        return  new ResponseEntity<>(categories, HttpStatus.CREATED);
    }
}
