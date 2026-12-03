package com.example.food_website_backend.Response;

import com.example.food_website_backend.Modal.USER_ROLE;
import lombok.Data;

@Data


public class AuthResponse {

    private  String jwt;

    private  String message;

    private USER_ROLE role;
}
