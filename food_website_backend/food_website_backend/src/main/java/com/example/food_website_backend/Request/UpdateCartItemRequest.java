package com.example.food_website_backend.Request;


import lombok.Data;

@Data
public class UpdateCartItemRequest {

    private  Long cartItemId;
    private  int quantity;
}
