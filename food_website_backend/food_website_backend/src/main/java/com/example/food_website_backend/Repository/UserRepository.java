package com.example.food_website_backend.Repository;

import com.example.food_website_backend.Modal.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User,Long> {


    public User findByEmail(String username);
}
