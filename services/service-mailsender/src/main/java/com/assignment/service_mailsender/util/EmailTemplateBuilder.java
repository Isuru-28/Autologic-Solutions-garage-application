package com.assignment.service_mailsender.util;

import com.assignment.service_mailsender.model.Email;

public class EmailTemplateBuilder {

    public static Email compileEmail(String to, String customSubject, String customBody) {
        Email email = new Email();
        email.setTo(to);

        email.setSubject("Booking " + customSubject);

        String templateBody = "Hello,\n\n"
                + "This is to let you know that we have attended the booking for your car at Wheels Doc. \n\n"
                + "Your booking has been:\n"
                + "*" + customBody + "*\n\n"
                + "This is an auto-generated mail. Please don't reply.\n\n"
                + "Best regards,\nWheels Doc Service Team";

        email.setBody(templateBody);

        return email;
    }
}
