package com.example.food_website_backend.Modal;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class IngredientsItem {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private  Long id;

    private  String name;

    @ManyToOne
    private IngredientCategory Category;


    @JsonIgnore
    @ManyToOne
    private  Restaurant restaurant;

    private boolean inStock = true; // By defult its true
}
