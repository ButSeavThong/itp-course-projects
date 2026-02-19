package com.thongfazon.customerservice;


import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/customers")

public class CustomerController {
    private final CustomerSerivce customerService;
    public CustomerController(CustomerSerivce customerService) {
        this.customerService = customerService;
    }

    @GetMapping
    public String getCustomer() {
        return customerService.getCustomer();
    }
}
