package com.quorvix.access.exception;
public class AlreadySubscribedException extends RuntimeException {
    public AlreadySubscribedException(String message) { super(message); }
}