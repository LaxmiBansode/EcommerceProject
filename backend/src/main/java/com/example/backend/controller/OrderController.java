package com.example.backend.controller;

import com.example.backend.entity.Order;
import com.example.backend.entity.OrderItem;
import com.example.backend.entity.Product;
import com.example.backend.service.OrderService;
import com.example.backend.dto.OrderRequest;
import com.example.backend.dto.OrderItemDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody OrderRequest orderRequest) {
        try {
            System.out.println("=== ORDER CREATION STARTED ===");
            System.out.println("Received OrderRequest: " + orderRequest);
            System.out.println("User ID: " + orderRequest.getUserId());
            System.out.println("Items: " + orderRequest.getItems());

            Order order = orderService.createOrder(orderRequest.getUserId(),
                    convertToOrderItems(orderRequest));

            System.out.println("Order created successfully with ID: " + order.getId());
            System.out.println("Order details: " + order);

            // Return a simple response with order ID
            Map<String, Object> response = new HashMap<>();
            response.put("id", order.getId());
            response.put("status", order.getStatus());
            response.put("totalAmount", order.getTotalAmount());
            response.put("message", "Order created successfully");

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            System.out.println("=== ORDER CREATION FAILED ===");
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId) {
        System.out.println("Getting orders for user: " + userId);
        List<Order> orders = orderService.getUserOrders(userId);
        System.out.println("Found orders: " + orders.size());
        return orders;
    }

    @GetMapping
    public List<Order> getAllOrders() {
        System.out.println("Getting all orders");
        List<Order> orders = orderService.getAllOrders();
        System.out.println("Total orders found: " + orders.size());
        return orders;
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long orderId, @RequestParam String status) {
        try {
            System.out.println("Updating order " + orderId + " status to: " + status);
            Order updatedOrder = orderService.updateOrderStatus(orderId, status);
            return ResponseEntity.ok(updatedOrder);
        } catch (RuntimeException e) {
            System.out.println("Status update failed: " + e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    // Helper method to convert DTO to entities
    private List<OrderItem> convertToOrderItems(OrderRequest orderRequest) {
        List<OrderItem> orderItems = new ArrayList<>();

        if (orderRequest.getItems() != null) {
            for (OrderItemDTO itemDTO : orderRequest.getItems()) {
                OrderItem orderItem = new OrderItem();

                // Create product with only ID for reference
                Product product = new Product();
                product.setId(itemDTO.getProductId());

                orderItem.setProduct(product);
                orderItem.setQuantity(itemDTO.getQuantity());
                // Price will be set in service when fetching actual product

                orderItems.add(orderItem);
            }
        }

        return orderItems;
    }
}