package com.example.food_website_backend.Repository;

import com.example.food_website_backend.Modal.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface OrderRepository extends JpaRepository<Order,Long> {

    public List<Order> findByCustomerId(Long userId);

    public  List<Order> findRestaurantById(Long restaurantId);
}
