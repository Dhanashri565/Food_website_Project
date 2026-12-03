package com.example.food_website_backend.Request;


import com.example.food_website_backend.Modal.Address;
import lombok.Data;

@Data
public class OrderRequest {

    private Long restaurantId;
    private Address deliveryAddress;
}
