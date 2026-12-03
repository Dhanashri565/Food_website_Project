package com.example.food_website_backend.Request;

import lombok.Data;

@Data
public class LoginRequest {

    private String email;
    private String password;
}
