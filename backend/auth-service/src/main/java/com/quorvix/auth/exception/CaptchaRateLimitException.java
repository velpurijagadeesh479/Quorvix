package com.quorvix.auth.exception;

public class CaptchaRateLimitException extends RuntimeException {
    public CaptchaRateLimitException(String message) {
        super(message);
    }
}
