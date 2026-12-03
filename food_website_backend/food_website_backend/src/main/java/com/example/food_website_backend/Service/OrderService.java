package com.example.food_website_backend.Service;

import com.example.food_website_backend.Modal.Order;
import com.example.food_website_backend.Modal.User;
import com.example.food_website_backend.Request.OrderRequest;
import org.springframework.stereotype.Service;

import java.util.List;


public interface OrderService {

    public Order createOrder(OrderRequest order, User user) throws Exception;

    public  Order updateOrder(Long orderId,String orderStatus) throws  Exception;

    public  void calcelOrder(Long orderId) throws Exception;

    public List<Order> getUsersOrder(Long userId)throws  Exception;

    public  List<Order> getRestaurantsOrder(Long restaurantId,String orderStatus)throws  Exception;

    public Order findOrderById(Long orderId) throws  Exception;
}
