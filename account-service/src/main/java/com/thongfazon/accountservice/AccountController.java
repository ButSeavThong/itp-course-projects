package com.thongfazon.accountservice;


import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/accounts")
@RequiredArgsConstructor
public class AccountController {
    private final AccountSerivce accountService;

    @GetMapping
    public Map<String, Object> getCustomer() {
        return accountService.getAccounts();
    }
}
