package com.example.food_website_backend.Controller;


import com.example.food_website_backend.Modal.IngredientCategory;
import com.example.food_website_backend.Modal.IngredientsItem;
import com.example.food_website_backend.Request.IngredientCategoryRequest;
import com.example.food_website_backend.Request.IngredientRequest;
import com.example.food_website_backend.Service.IngredientService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/ingredients")
@SecurityRequirement(name = "bearerAuth")
public class IngredientController {

    @Autowired
    private IngredientService ingredientService;


    @PostMapping("/category")
    public ResponseEntity<IngredientCategory> createIngredientCategory(
            @RequestBody IngredientCategoryRequest req) throws Exception {
        IngredientCategory item = ingredientService.createIngredientCategory(req.getName(),
                req.getRestaurantId());
        return  new ResponseEntity<>(item, HttpStatus.CREATED);
    }

    @PostMapping()
    public ResponseEntity<IngredientsItem> createIngredientItem(
            @RequestBody IngredientRequest req) throws Exception {
        IngredientsItem item = ingredientService.createIngredientItem(req.getRestaurantId(),
                req.getName(),req.getCategoryId());
        return  new ResponseEntity<>(item, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/stoke")
    public ResponseEntity<IngredientsItem> updateIngredientStock(
           @PathVariable Long id) throws Exception {
        IngredientsItem item = ingredientService.updateStock(id);
        return  new ResponseEntity<>(item, HttpStatus.CREATED);
    }

    @GetMapping("/restaurant/{id}")
    public ResponseEntity<List<IngredientsItem>> getRestaurantIngredient(
            @PathVariable Long id) throws Exception {
        List<IngredientsItem> items = ingredientService.findRestaurantsIngredients(id);
        return  new ResponseEntity<>(items, HttpStatus.OK);
    }

    @GetMapping("/restaurant/{id}/category")
    public ResponseEntity<List<IngredientCategory>> getRestaurantIngredientCategory(
            @PathVariable Long id) throws Exception {
        List<IngredientCategory> items = ingredientService.findIngredientCategoryByRestaurantId(id);
        return  new ResponseEntity<>(items, HttpStatus.OK);
    }




}
