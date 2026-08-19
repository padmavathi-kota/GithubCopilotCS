package com.expense.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.security.Principal;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.Set;

@RestController
@RequestMapping("/api")
public class SyncController {

    // In-memory per-user seen clientTxId store for PoC/idempotency demonstration only.
    private static final ConcurrentMap<String, Set<String>> seenByUser = new ConcurrentHashMap<>();

    @PostMapping("/transactions")
    public ResponseEntity<Map<String, Object>> postTransaction(@RequestBody TransactionPayload tx, Principal principal) {
        String user = (principal != null) ? principal.getName() : "anonymous";
        Set<String> seen = seenByUser.computeIfAbsent(user, k -> ConcurrentHashMap.newKeySet());
        boolean already = !seen.add(tx.clientTxId);

        Map<String, Object> resp = new HashMap<>();
        resp.put("clientTxId", tx.clientTxId);

        if (already) {
            resp.put("status", "already_exists");
            resp.put("serverId", null);
            return ResponseEntity.ok(resp);
        }

        // PoC: accept and acknowledge creation. Real implementation should persist and return DB id.
        resp.put("status", "created");
        resp.put("serverId", UUID.randomUUID().toString());
        return ResponseEntity.status(HttpStatus.CREATED).body(resp);
    }

    public static class TransactionPayload {
        public String clientTxId;
        public String date; // YYYY-MM-DD
        public String type; // Income|Expense
        public String category;
        public BigDecimal amount;
        public String description;

        public TransactionPayload() {
        }
    }

}
