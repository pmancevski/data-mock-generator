package com.mockify.backend.dto;

public record ApiResponse<T>(
        boolean success,
        String message,
        T data
) {
}