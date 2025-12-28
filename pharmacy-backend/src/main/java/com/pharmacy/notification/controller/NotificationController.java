package com.pharmacy.notification.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:3000")
public class NotificationController {

    private final SseEmitter emitter = new SseEmitter(Long.MAX_VALUE);

    @GetMapping("/stream")
    public SseEmitter stream() {
        return emitter;
    }

    // CALL THIS METHOD WHEN EVENT HAPPENS
    public void sendNotification(String message) {
        try {
            emitter.send(SseEmitter.event().data(message));
        } catch (Exception e) {
            emitter.complete();
        }
    }
}
