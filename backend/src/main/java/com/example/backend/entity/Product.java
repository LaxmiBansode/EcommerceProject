package com.example.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;

    @Column(nullable = false)
    private Double price;

    private Integer stockQuantity;
    private String imageUrl;

    // Remove the createdBy field for now to simplify
    // @ManyToOne
    // @JoinColumn(name = "user_id")
    // private User createdBy;
}