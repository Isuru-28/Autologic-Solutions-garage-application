package com.assignment.service_mailsender.controller;

import com.assignment.service_mailsender.model.Email;
import com.assignment.service_mailsender.service.EmailSenderService;
import com.assignment.service_mailsender.util.EmailTemplateBuilder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/emailservice")
public class EmailSenderController {

    @Autowired
    private EmailSenderService emailSenderService;

    @PostMapping("/send")
    public String sendEmail(@RequestBody Email email) {
        try {
            String to = email.getTo();
            String subject = email.getSubject();
            String body = email.getBody();

            Email compiledEmail = EmailTemplateBuilder.compileEmail(to, subject, body);

            emailSenderService.sendMail(compiledEmail.getTo(), compiledEmail.getSubject(), compiledEmail.getBody());
            return "Email sent successfully!";
        } catch (Exception e) {
            e.printStackTrace();
        }
        return "Email sent failed!";
    }
}
