package com.example.crudapp.config;

import com.example.crudapp.model.Category;
import com.example.crudapp.model.Product;
import com.example.crudapp.repository.CategoryRepository;
import com.example.crudapp.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import java.util.Arrays;

@Configuration
public class WebConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                        .allowedOrigins("http://localhost:5173", "http://localhost:3000")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }

    @Bean
    public CommandLineRunner initDatabase(CategoryRepository categoryRepository, ProductRepository productRepository) {
        return args -> {
            Category electronics = new Category(null, "Điện tử", "Thiết bị điện tử công nghệ", null);
            Category fashion = new Category(null, "Thời trang", "Quần áo giày dép phụ kiện", null);
            Category home = new Category(null, "Gia dụng", "Đồ dùng gia đình thiết yếu", null);
            
            categoryRepository.saveAll(Arrays.asList(electronics, fashion, home));

            Product laptop = new Product(null, "MacBook Pro M3", 39900000.0, electronics);
            Product phone = new Product(null, "iPhone 15 Pro Max", 29900000.0, electronics);
            Product shirt = new Product(null, "Áo sơ mi Oxford", 350000.0, fashion);
            Product pan = new Product(null, "Chảo chống dính Tefal", 650000.0, home);

            productRepository.saveAll(Arrays.asList(laptop, phone, shirt, pan));

            System.out.println(">>> ĐÃ KHỞI TẠO DỮ LIỆU MẪU THÀNH CÔNG VÀO DATABASE H2 <<<");
        };
    }
}
