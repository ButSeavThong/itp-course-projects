package com.thongfazon.accountservice;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class AccountSerivce {

    public Map<String, Object> getAccounts() {

        List<Map<String, Object>> accounts = List.of(
                Map.of(
                        "id", 1,
                        "accountNumber", "ACC-001",
                        "accountName", "ThongFazon",
                        "balance", 1500.50,
                        "currency", "USD"
                ),
                Map.of(
                        "id", 2,
                        "accountNumber", "ACC-002",
                        "accountName", "Sok Dara",
                        "balance", 2500.00,
                        "currency", "USD"
                ),
                Map.of(
                        "id", 3,
                        "accountNumber", "ACC-003",
                        "accountName", "Chan Vuthy",
                        "balance", 980.75,
                        "currency", "KHR"
                ),
                Map.of(
                        "id", 4,
                        "accountNumber", "ACC-004",
                        "accountName", "Kim Hong",
                        "balance", 12000.00,
                        "currency", "USD"
                ),
                Map.of(
                        "id", 5,
                        "accountNumber", "ACC-005",
                        "accountName", "Nita",
                        "balance", 430.25,
                        "currency", "KHR"
                )
        );

        return Map.of(
                "total", accounts.size(),
                "data", accounts
        );
    }
}
