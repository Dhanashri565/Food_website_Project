package com.example.food_website_backend.Service;

import com.example.food_website_backend.Modal.Cart;
import com.example.food_website_backend.Modal.CartItem;
import com.example.food_website_backend.Request.AddCartItemRequest;

import java.net.InterfaceAddress;

public interface CartService {


    public  CartItem addItemToCart(AddCartItemRequest req,String jwt) throws  Exception;

    public  CartItem updateCartItemQuantity(Long cartItemId,int quantity) throws  Exception;

    public Cart removeItemFromCart(Long cartItemId,String jwt)throws  Exception;

    public  Long calculateCartTotals(Cart cart)throws  Exception;

    public  Cart findCartById(Long id)throws  Exception;

    public  Cart findCartByUserId(Long userId) throws  Exception;

    public  Cart clearCart(Long userId)throws  Exception;
}
