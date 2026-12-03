package com.example.food_website_backend.Request;

import com.example.food_website_backend.Modal.Address;
import com.example.food_website_backend.Modal.ContactInformation;
import lombok.Data;

import java.util.List;

@Data
public class CreateRestaurantRequest {

    private Long id;
    private  String name;
    private  String description;
    private  String cuisineType;
    private Address address;
    private ContactInformation contactInformation;
    private String openingHours;
    private List<String> images;

}
