package com.example.food_website_backend.Service;

import com.example.food_website_backend.Modal.User;

public interface UserService {

    //--------------------------------------> find user by JWT TOKEN

    public User findUserByJwtToken(String Jwt) throws  Exception;

    //--------------------------------------> find user by Email

    public  User findUserByEmail(String email) throws  Exception;
}
